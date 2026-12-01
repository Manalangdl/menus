import React from 'react'
import { useState } from 'react'

const Delete = (props) => {

    const [deleteBtn, setDeleteBtn] = useState(false);

    const deleteReview = async () => {
        const response = await fetch(
            `https://colamunchies-backend.onrender.com/api/reviews/${props.id}`,
            {
                method: "DELETE",
            }
        )

        if (response.ok) {
            // make a pop up say it was deleted, then timeout before refreshing
            window.location.reload();
        }
    }

    return (
    <>
        <button 
        onClick={() => {setDeleteBtn( (prev) => { return prev ? false : true } )}}
        className={`${deleteBtn ? "cancel" : ""}`} >
            {deleteBtn ? "Cancel" : "Delete"}
        </button>

        {deleteBtn ? <button className='confirm' onClick={deleteReview}>Confirm</button> : <></>}
    </>
    )
}

export default Delete