import { Request, Response, NextFunction } from "express";
import { config } from "../config.js";

export function handlerReadiness(req: Request, res: Response) {
  res.set("Content-Type", "text/plain");
  res.send("OK");
}

export function middlewareLogResponse(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  res.on("finish", () => {
    const status = res.statusCode;
    if (res.statusCode !== 200) {
      console.log(
        `[NON-OK] ${req.method} ${req.url} - Status: ${res.statusCode}`,
      );
    }
  });
  next();
}

export function middlewareMetricsInc(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  config.fileServerHits = config.fileServerHits + 1;
  next();
}

export function handlerMetrics(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  res.set({
    "Content-Type": "text/html",
    charset: "utf8",
  });
  const html = `<html>
      <body>
          <h1>Welcome, Chirpy Admin</h1>
          <p>Chirpy has been visited ${config.fileServerHits} times!</p>
      </body>
  </html>`;
  res.send(html);
  next();
}

export function handlerReset(req: Request, res: Response, next: NextFunction) {
  config.fileServerHits = 0;
  res.status(200).send("200 OK");
  next();
}
