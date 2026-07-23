import { HttpException, HttpStatus } from '@nestjs/common';

export class DomainException extends HttpException {
  constructor(message: string, status: HttpStatus = HttpStatus.BAD_REQUEST) {
    super(message, status);
  }
}

export class ResourceNotFoundException extends DomainException {
  constructor(resourceName: string, identifier?: string) {
    const detail = identifier ? ` with identifier '${identifier}'` : '';
    super(`${resourceName}${detail} was not found`, HttpStatus.NOT_FOUND);
  }
}
