import Delete from './Delete'
import React from 'react'

const Adjust = (props) => {
  return (
    <div id='adjust' className='flex flex-column'>

        <button>Edit</button>
        <Delete id={props.id} />

    </div>
  )
}

export default Adjust