
import CareScale from './CareScale'
import '../styles/PlantItem.css'
import Swal from 'sweetalert2';


function handleClick(plantName) {
	Swal.fire({
      title: "Bienvenue 🌿",
      text: `Vous voulez acheter 1 ${plantName} ? Très bon choix 🌱✨` ,
      icon: "success",
      confirmButtonText: "OK",
	  confirmButtonColor: '#28a745', // bouton vert
    });
}

function PlantItem({ cover, name, water, light, price }) {
	return (
		<li className='lmj-plant-item' onClick={() => handleClick(name)}>
			<span className='lmj-plant-item-price'>{price}€</span>
			<img className='lmj-plant-item-cover' src={cover} alt={`${name} cover`} />
			{name}
			<div>
				<CareScale careType='water' scaleValue={water} />
				<CareScale careType='light' scaleValue={light} />
			</div>
		</li>
	)
}

export default PlantItem