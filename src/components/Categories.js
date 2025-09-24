import '../styles/Categories.css'

function Categories({ setActiveCategory, categories, activeCategory }) {
	return (
		<div className='lmj-categories'>
			<select
				value={activeCategory}
				onChange={(e) => setActiveCategory(e.target.value)}
				className='lmj-categories-select '
			>
				<option className='list-group-item list-group-item-success'   value=''>toutes les plantes</option>
				{categories.map((cat) => (
					<option className='list-group-item list-group-item-success' key={cat} value={cat}>
						{cat}
					</option>
				))}
			</select>
			<button  className='btn btn-outline-success'  onClick={() => setActiveCategory('')}>Réinitialiser</button>
		</div>
	)
}

export default Categories