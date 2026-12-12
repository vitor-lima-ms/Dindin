import { isAxiosError } from 'axios';
import UnauthorizedError from './unauthorized.error';

export default function mountServerErrorMessage(error: unknown): string {
  if (error instanceof UnauthorizedError) return '401 - Não autorizado';

  if (isAxiosError(error)) {
    if (error.response && error.response.data) {
      const errorResData = error.response.data;

      return `${errorResData.statusCode ?? error.response.status} - ${errorResData.message ?? error.message}`;
    }
    return 'Erro desconhecido (A)';
  }

  return 'Erro desconhecido';
}
