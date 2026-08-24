/** Человекочитаемое сообщение об ошибке API / сети */
export function getQueryErrorMessage(
  error: unknown,
  fallback = 'Запустите backend и PostgreSQL, затем нажмите «Повторить».',
): string {
  if (!error) {
    return fallback
  }

  const axiosLike = error as {
    code?: string
    message?: string
    response?: { status?: number; data?: { message?: string } }
  }

  if (axiosLike.code === 'ERR_NETWORK' || axiosLike.message === 'Network Error') {
    return 'Нет связи с API. Запустите backend (`docker compose up -d java`) и PostgreSQL.'
  }

  if (axiosLike.response?.status === 404) {
    return 'Запрошенные данные не найдены.'
  }

  if (axiosLike.response?.status && axiosLike.response.status >= 500) {
    return 'Сервер временно недоступен. Попробуйте ещё раз через минуту.'
  }

  if (axiosLike.response?.data?.message) {
    return axiosLike.response.data.message
  }

  if (error instanceof Error && error.message && error.message !== 'Network Error') {
    return error.message
  }

  return fallback
}
