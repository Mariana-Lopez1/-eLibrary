import {Link} from 'react-router-dom';

export default function NotFound(){
    return(
        <section className='center'>
            <h1>404</h1>
            <p>La pagina que buscas no existe</p>
            <Link to ="/" className='btn'>Volver al inicio</Link>
        </section>
    );
}