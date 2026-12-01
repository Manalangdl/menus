import Delete from './Delete'
import React from 'react'

const Adjust = (props) => {
  return (
    <div id='adjust' className='flex flex-column'>

        <button onClick={() => props.setEditor( (prev) => { return prev ? false : true } ) }>
            {props.editor ? "Cancel" : "Edit"}
        </button>

        <Delete id={props.id} />

    </div>
  )
}

export default Adjust