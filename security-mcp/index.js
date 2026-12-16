
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// --------------------------------------------------
// PROJECT CONFIGURATION
// --------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, "..");
const SOURCE_DIR = path.join(PROJECT_ROOT, "src");

async function getSourceFiles(directory, baseDirectory = SOURCE_DIR) {
    const entries = await fs.readdir(directory, { withFileTypes: true });

    const files = [];

    for (const entry of entries) {
        const fullPath = path.join(directory, entry.name);

        // Ignore symbolic links
        if (entry.isSymbolicLink()) continue;

        if (entry.isDirectory()) {
            files.push(...await getSourceFiles(fullPath, baseDirectory));
        } else if (entry.isFile()) {
            files.push(path.relative(PROJECT_ROOT, fullPath));
        }
    }

    return files;
}

function isInside(parent, target) {
    const relative = path.relative(parent, target);

    return relative === "" ||
        (!relative.startsWith(".." + path.sep) &&
         relative !== ".." &&
         !path.isAbsolute(relative));
}

async function getAllowedFile(relativePath) {
    if (path.isAbsolute(relativePath)) {
        throw new Error("Absolute paths are not allowed.");
    }

    const resolvedPath = path.resolve(PROJECT_ROOT, relativePath);

    const allowed =
        isInside(SOURCE_DIR, resolvedPath) ||
        resolvedPath === path.join(PROJECT_ROOT, "prisma", "schema.prisma");

    if (!allowed) {
        throw new Error("Access denied: file is outside allowed directories.");
    }

    const realPath = await fs.realpath(resolvedPath);
    const realRoot = await fs.realpath(PROJECT_ROOT);
    const realSource = await fs.realpath(SOURCE_DIR);

    if (
        !isInside(realRoot, realPath) ||
        !(
            isInside(realSource, realPath) ||
            realPath === await fs.realpath(
                path.join(PROJECT_ROOT, "prisma", "schema.prisma")
            )
        )
    ) {
        throw new Error("Access denied: invalid file path.");
    }

    const stat = await fs.stat(realPath);

    if (!stat.isFile()) {
        throw new Error("Only files can be read.");
    }

    if (stat.size > 100_000) {
        throw new Error("File too large. Maximum allowed size is 100 KB.");
    }

    return realPath;
}



const SCAN_RULES = [
    {
        id: "DANGEROUS_EVAL",
        severity: "HIGH",
        description: "Use of eval() can execute dynamically supplied JavaScript.",
        pattern: /\beval\s*\(/
    },
    {
        id: "SENSITIVE_LOGGING",
        severity: "MEDIUM",
        description: "Possible logging of passwords, tokens or secrets.",
        pattern: /console\.(?:log|info|debug|warn)\s*\(.*(?:password|token|secret|authorization|cookie)/i
    },
    {
        id: "UNSAFE_PRISMA_RAW",
        severity: "HIGH",
        description: "Unsafe Prisma raw query method detected. Check for SQL injection risks.",
        pattern: /\$(?:queryRawUnsafe|executeRawUnsafe)\b/
    }
];

async function runSecurityScan() {
    const files = await getSourceFiles(SOURCE_DIR);
    const findings = [];

    for (const relativePath of files) {
        const safePath = await getAllowedFile(relativePath);
        const content = await fs.readFile(safePath, "utf-8");

        const lines = content.split(/\r?\n/);

        lines.forEach((line, index) => {
            for (const rule of SCAN_RULES) {
                if (rule.pattern.test(line)) {
                    findings.push({
                        ruleId: rule.id,
                        severity: rule.severity,
                        file: relativePath,
                        line: index + 1,
                        description: rule.description,
                        matchedCode: line.trim().slice(0, 200)
                    });
                }
            }
        });
    }

    return {
        scannedFiles: files.length,
        totalFindings: findings.length,
        findings
    };
}


// --------------------------------------------------
// MCP SERVER
// --------------------------------------------------

serveStdio(() => {
    const server = new McpServer({
        name: "security-playground",
        version: "1.0.0"
    });

    // TOOL 1: PROJECT OVERVIEW

    server.registerTool(
        "project_overview",
        {
            description: "Get an overview of the Security Playground project.",
            inputSchema: z.object({})
        },
        async () => {
            try {
                const packageData = JSON.parse(
                    await fs.readFile(
                        path.join(PROJECT_ROOT, "package.json"),
                        "utf-8"
                    )
                );

                const sourceFiles = await getSourceFiles(SOURCE_DIR);

                return {
                    content: [{
                        type: "text",
                        text: JSON.stringify({
                            projectName: packageData.name,
                            dependencies: Object.keys(
                                packageData.dependencies || {}
                            ),
                            sourceFileCount: sourceFiles.length,
                            sourceDirectories: [
                                "config",
                                "controllers",
                                "middleware",
                                "routes",
                                "services",
                                "utils",
                                "validators"
                            ]
                        }, null, 2)
                    }]
                };
            } catch (error) {
                return {
                    isError: true,
                    content: [{ type: "text", text: error.message }]
                };
            }
        }
    );

    // TOOL 2: LIST SOURCE FILES

    server.registerTool(
        "list_source_files",
        {
            description: "List all files inside the project's src directory.",
            inputSchema: z.object({})
        },
        async () => {
            try {
                const files = await getSourceFiles(SOURCE_DIR);

                return {
                    content: [{
                        type: "text",
                        text: JSON.stringify(files, null, 2)
                    }]
                };
            } catch (error) {
                return {
                    isError: true,
                    content: [{ type: "text", text: error.message }]
                };
            }
        }
    );

    // TOOL 3: READ SOURCE FILE

    server.registerTool(
        "read_source_file",
        {
            description:
                "Read a permitted source file or Prisma schema from the project.",
            inputSchema: z.object({
                relativePath: z.string().min(1).max(300)
            })
        },
        async ({ relativePath }) => {
            try {
                const safePath = await getAllowedFile(relativePath);

                const content = await fs.readFile(safePath, "utf-8");

                return {
                    content: [{
                        type: "text",
                        text: content
                    }]
                };
            } catch (error) {
                return {
                    isError: true,
                    content: [{
                        type: "text",
                        text: error.message
                    }]
                };
            }
        }
    );


    // TOOL 4: SECURITY SCAN

    server.registerTool(
        "security_scan",
        {
            description:
                "Scan permitted source files for common security risks.",
            inputSchema: z.object({})
        },
        async () => {
            try {
                const result = await runSecurityScan();

                return {
                    content: [{
                        type: "text",
                        text: JSON.stringify(result, null, 2)
                    }]
                };
            } catch (error) {
                return {
                    isError: true,
                    content: [{
                        type: "text",
                        text: error.message
                    }]
                };
            }
        }
    );


    return server;
});

// run cmd: npx -y @modelcontextprotocol/inspector node index.js