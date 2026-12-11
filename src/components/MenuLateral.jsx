import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral({ onSelecionarPagina }) {

async function sair() {
    await supabase.auth.signOut()
}

    return (
        <aside className="menu-lateral">

            <h2>Menu</h2>

            <ul>

                <li>
                    <button onClick={() => onSelecionarPagina('dashboard')}>
                        Dashboard
                    </button>
                </li>

                <li>
                    <button onClick={() => onSelecionarPagina('areas')}>
                        Áreas de Contribuição
                    </button>
                </li>

                <li>
                    <button onClick={() => onSelecionarPagina('contribuintes')}>
                        Contribuintes
                    </button>
                </li>

                <li>
                    <button onClick={sair}>Sair</button>
                </li>

            </ul>

        </aside>
    )
}

export default MenuLateral