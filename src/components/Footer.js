import { useState } from 'react'
import '../styles/Footer.css'

function Footer() {
	const [inputValue, setInputValue] = useState('')

	function handleInput(e) {
		setInputValue(e.target.value)
	}

	function handleBlur() {
		if (!inputValue.includes('@')) {
			alert("Attention, il n'y a pas d'@, ceci n'est pas une adresse valide 😥")
		}
	}

	return (
		<footer className='lmj-footer'>
		<div className='container'>
			<div className='row align-items-center'>
			<div className=' col-12 col-md-4'>
			<div className='lmj-footer-elem'>
				Pour les passionné·e·s de plantes 🌿🌱🌵
			</div>
			<div className='lmj-footer-elem'>Laissez-nous votre mail :</div>
			<input
				placeholder='Entrez votre mail'
				onChange={handleInput}
				value={inputValue}
				onBlur={handleBlur}
			/>
			</div>
			<div className=' col-12 col-md-4 text-md-center'>
                <ul class="list-unstyled mb-0">
                        <li>
                            <a href="#" class="text-decoration-none text-dark lmj-footer-elem" data-bs-toggle="modal"
                               data-bs-target="#mentionsLegales">Mentions Legales</a>
                        </li>
                    </ul>
			</div>
			<div className='col-12 col-md-4 text-md-end'>
            <ul class="list-inline mb-0">
				<div className='lmj-footer-elem'> Contactez-nous !</div>
                        <li class="list-inline-item">
                            <a href="https://www.linkedin.com/in/rajaa-mahroug-7b7916344" class="text-decoration-none text-dark" data-bs-toggle="tooltip"
                               title="LinkedIn">
                                <i class="fab fa-linkedin fa-2x"></i>
                            </a>
                        </li>
                        <li class="list-inline-item">
                            <a href="mailto:rajaa.mahroug@uit.ac.ma" class="text-decoration-none text-dark" data-bs-toggle="tooltip" title="Email">
                               <i class="fas fa-envelope fa-2x"></i>
                             </a>
                        </li>

                        <li class="list-inline-item">
                            <a href="https://github.com/rajaagl" class="text-decoration-none text-dark" data-bs-toggle="tooltip" title="Github">
                                <i class="fab fa-github-square fa-2x"></i>
                            </a>
                        </li>
                    </ul>
			</div>
			</div>
		</div>
		 
<div class="modal fade" id="mentionsLegales" tabindex="-1" aria-labelledby="mentionsLegalesLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="mentionsLegalesLabel">Mentions Légales</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
            </div>
            <div class="modal-body">
                <p><strong>Nom du site :</strong> La maison jungle 🌿🌱🌵 </p>
                <p><strong>Éditeur :</strong> Rajaa Mahroug</p>
                <p><strong>Adresse :</strong> Kénitra, Maroc</p>
                <p><strong>Contact :</strong> <a href="mailto:rajaa.mahroug@uit.ac.ma">rajaa.mahroug@uit.ac.ma</a></p>
                <p><strong>Hébergement :</strong> Ce site est hébergé gratuitement par <a href="https://pages.github.com/" target="_blank">GitHub Pages</a>.</p>
                <p><strong>Propriété intellectuelle :</strong> Tout contenu de ce site (textes, images, logos, code source) est la propriété de Rajaa Mahroug et ne peut être utilisé sans autorisation.</p>
                <p><strong>Cookies :</strong> Ce site n’utilise pas de cookies pour la collecte de données.</p>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-success" data-bs-dismiss="modal">Fermer</button>
            </div>
        </div>
    </div>
</div>
        
		</footer>
	)
}

export default Footer