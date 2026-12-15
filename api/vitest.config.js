import { defineConfig } from "vitest/config"

export default defineConfig({
    test: {
        environment:"node",
        include: ["tests/**/*.test.js"],
        env:{
            NODE_ENV: "test",
            JWT_SECRET: "secreto para pruebas",
            JWT_EXPIRA: "1h"
        },
        setupFiles: ["test/helpers/setup-db.js"],
        hookTimeout: 60_000,
        coverage: {
            provider:"v8",
            reporter: ["test", "html"],
            include: ["controllers/**", "helpers/**", "middleware/**"]
        }
    }
})