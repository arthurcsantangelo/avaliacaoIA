export class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
  }
}

export function notFound(message) {
  return new HttpError(404, message);
}

export function badRequest(message) {
  return new HttpError(400, message);
}
