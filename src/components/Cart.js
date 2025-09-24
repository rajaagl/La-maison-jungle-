import { useState } from 'react'
import { useEffect } from 'react'
import '../styles/Cart.css'
import Swal from 'sweetalert2'
import walletIcon from '../assets/wallet.png';

function Cart({ cart, updateCart }) {
    const [isOpen, setIsOpen] = useState(true)
    const total = cart.reduce(
        (acc, plantType) => acc + plantType.amount * plantType.price,
            0
        )
    useEffect(() => {
    //alert(`J'aurai ${total}€ à payer 💸`)
    Swal.fire({
        text: `J'aurai ${total}€ à payer 💸`,
        confirmButtonColor: '#28a745', // bouton vert
        imageUrl: walletIcon,
        imageWidth: 80,
        imageHeight: 80,
        imageAlt: 'Icône de portefeuille',
    })
    }, [total])

    return isOpen ? (
        <div className='lmj-cart'>
            <button
                className='lmj-cart-toggle-button'
                onClick={() => setIsOpen(false)}
            >
                Fermer
            </button>
            {cart.length > 0 ? (
                <div>
                    <h2>Panier</h2>
                    <ul>
                        {cart.map(({ name, price, amount }, index) => (
                            <div key={`${name}-${index}`}>
                                    {name} {price}€ x {amount}
                            </div>
                        ))}
                    </ul>
                    <h3>Total :{total}€</h3>
                    <button className='btn btn-success' onClick={() => updateCart([])}>Vider le panier</button>
                </div>
            ) : (
                <div>Votre panier est vide</div>
            )}
        </div>
    ) : (
        <div className='lmj-cart-closed'>
            <button
                className='lmj-cart-toggle-button '
                onClick={() => setIsOpen(true)}
            >
                Ouvrir le Panier
            </button>
        </div>
    )
}
export default Cart