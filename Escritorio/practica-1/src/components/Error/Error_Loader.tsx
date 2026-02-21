

export const Error = (params: { message: string }) => (
  <h3>{"error al obtener los datos:  "+params.message}</h3>
);

export const Loader = () => {
return <h2>Cargando...</h2>;
}