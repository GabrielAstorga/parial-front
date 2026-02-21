Comandos necesarios:
npm install
npm run dev

env: 
En el env he dejado este enlace : "https://swapi.dev/api/people" , aunque he dejado el enlace comentado en el archivo api.ts

Explicación de código: para esta practica he creado los siguientes componentes: App que es donde he realizado un fetchPeople en el que hacia una llamada a la API añadiendo la variable page que es un estado que cada vez que el usuario pulsa el boton siguiente pagina se actualiza su valor, lo que hace que vuelva a generar el fetch debido a que el estado page esta en el useEffect. Una vez ya ha realizado la llamda el fetch si ha ocurrido en error saldra en la pagina un mensaje de error, pero si ha salido correctamente, hara un setPeople que actualiza la variable people añadiendo los nuevos personajes. Añadir que he creado un boton "siguiente pagina" que es el que usa el usuario para generar más personajes (uso un estado para actualizar el numero de pagina).


El componente CharacterList recibe el array de personajes como prop y se encarga de renderizar a los personajes usando CharacterCard


El componente CharacterCard recibe el objeto que contiene la informacion del personaje y muestra los datos de los personajes 

Finalemnte el componente Error_Loader en este he creado la funcion Error que recibe por paramentro el mensaje de error que genera y devuelve una frase indicando que ha habido un error y cual es el error. Luego está la función Loader la cual envia el mensaje Cargando...