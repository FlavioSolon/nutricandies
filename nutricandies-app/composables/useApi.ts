export function useApi() {
  const config = useRuntimeConfig();
  const apiBase: string = config.public.apiBase || 'https://api.nutricandies.com/api';

  const post = async <T>(endpoint: string, data: Record<string, any>): Promise<T> => {
    // Remove barras duplicadas
    const url = `${apiBase.replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;
    try {
      return await $fetch<T>(url, {
        method: 'POST',
        body: data,
      });
    } catch (error: any) {
      console.error('Erro na requisição:', error);

      if (error?.response?._data?.message) {
        throw new Error(error.response._data.message);
      }

      throw new Error('Erro ao enviar dados. Tente novamente mais tarde.');
    }
  };

  return { post };
}
