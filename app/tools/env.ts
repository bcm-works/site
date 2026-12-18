import { readFileSync } from "node:fs";
import { parse as envParse } from "dotenv";

export class Env {
  private env: Record<string, string> = {};
  private envFileDefault: string = "./.env";
  private envFileExists: boolean = false;

  constructor(envFile: string = this.envFileDefault) {
    // Attempt to load the env file, or fallback to using system env vars
    try {
      const envFileContent = readFileSync(envFile, "utf8");
      this.env = envParse(envFileContent);
      this.envFileExists = true;
    } catch (_error: unknown) {
      this.env = { ...process.env } as Record<string, string>;
    }
  }

  public hasFile(): boolean {
    return this.envFileExists;
  }

  public get(varName: string, defaultValue?: string): string {
    return this.env[varName] || defaultValue || "";
  }

  public has(varName: string): boolean {
    return this.get(varName) !== undefined;
  }

  public getNumber(varName: string, defaultValue?: number): number {
    if (defaultValue) {
      return Number(this.get(varName)) || defaultValue;
    }

    return Number(this.get(varName)) || 0;
  }

  public getSiteEnv(): string {
    return this.get("SITE_ENV", "other");
  }

  public isLocal(): boolean {
    return this.get("SITE_ENV", "other") == "local";
  }

  public getUrl(): string {
    if (this.isLocal()) {
      const port = this.getPort();
      return `http://localhost:${port}`;
    }

    return this.get("SITE_URL", "https://bcm.works");
  }

  public getPort(): number {
    const sysPort = this.getNumber("PORT", 0);

    if (sysPort > 0) {
      return sysPort;
    }

    return this.getNumber("SITE_PORT", 8000);
  }

  public getBuildDir(): string {
    return this.get("SITE_BUILD_DIR", "build");
  }

  public getPublicDir(): string {
    return this.get("SITE_PUBLIC_DIR", "public");
  }
}
