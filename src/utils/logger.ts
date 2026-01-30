// Utilidad de logging que guarda los logs para descargar

class SessionLogger {
    private logs: string[] = [];
    private sessionStart: string;

    constructor() {
        this.sessionStart = new Date().toISOString();
        this.log('===== SESSION STARTED =====');
    }

    log(...args: any[]) {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');

        const logEntry = `[${timestamp}] ${message}`;
        this.logs.push(logEntry);

        // También mantener el console.log original
        console.log(...args);
    }

    warn(...args: any[]) {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');

        const logEntry = `[${timestamp}] ⚠️ WARNING: ${message}`;
        this.logs.push(logEntry);
        console.warn(...args);
    }

    error(...args: any[]) {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');

        const logEntry = `[${timestamp}] ❌ ERROR: ${message}`;
        this.logs.push(logEntry);
        console.error(...args);
    }

    getLogs(): string[] {
        return [...this.logs];
    }

    getLogsAsText(): string {
        return this.logs.join('\n');
    }

    downloadLogs() {
        const content = this.getLogsAsText();
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `session_${this.sessionStart.replace(/[:.]/g, '-')}.log`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    clear() {
        this.logs = [];
        this.sessionStart = new Date().toISOString();
        this.log('===== SESSION CLEARED =====');
    }

    getLogCount(): number {
        return this.logs.length;
    }
}

// Singleton instance
export const logger = new SessionLogger();

// Exponer globalmente para acceso desde consola del navegador
if (typeof window !== 'undefined') {
    (window as any).sessionLogger = logger;

    // Interceptar console.log, console.warn, console.error para capturar todos los logs
    const originalConsoleLog = console.log.bind(console);
    const originalConsoleWarn = console.warn.bind(console);
    const originalConsoleError = console.error.bind(console);

    console.log = (...args: any[]) => {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        logger['logs'].push(`[${timestamp}] ${message}`);
        originalConsoleLog(...args);
    };

    console.warn = (...args: any[]) => {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        logger['logs'].push(`[${timestamp}] ⚠️ WARNING: ${message}`);
        originalConsoleWarn(...args);
    };

    console.error = (...args: any[]) => {
        const timestamp = new Date().toISOString();
        const message = args.map(arg =>
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ');
        logger['logs'].push(`[${timestamp}] ❌ ERROR: ${message}`);
        originalConsoleError(...args);
    };
}

export default logger;
