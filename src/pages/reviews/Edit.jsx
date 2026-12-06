import React from 'react'

import { useState } from 'react';

const Edit = (props) => {
    const [stars, setStars] = useState("0");

    const [body, setBody] = useState(() => {
        const today = new Date();
        return {
            name: props.rev.name,
            restaurant: props.rev.restaurant,
            review: props.rev.review,
            link: props.rev.link,
            stars: Number(props.rev.stars),
            month: Number(today.getMonth()),
            day: Number(today.getDate()),
            year: Number(today.getFullYear()),
            src: null
        }
    });
    const [result, setResult] = useState("");

    const FormSubmission = async (e) => {
        e.preventDefault();

        setResult("Sending...");

        const formData = new FormData();
        formData.append("name", body.name || "");
        formData.append("restaurant", body.restaurant || "");
        formData.append("review", body.review || "");
        formData.append("stars", body.stars || 0);
        formData.append("month", Number(body.month));
        formData.append("day", Number(body.day));
        formData.append("year", Number(body.year));
        formData.append("link", body.link || "");

        if (body.src) {
        formData.append("src", body.src); // Must match multer's "img" field name!
        }

        // adding the current date when review was posted here
        await console.log(body);
        try {
        const response = await fetch("https://colamunchies-backend.onrender.com/api/reviews/" + props.rev._id, {
            method: "PUT",
            body: formData
        })

        const data = await response.json();

        if (response.ok) {
            
            setResult("Review has been Edited");

            // Reset state back to defaults
            const today = new Date();
            setBody({
                name: props.rev.name,
                restaurant: props.rev.restaurant,
                review: props.rev.review,
                link: props.rev.link,
                stars: Number(props.rev.stars),
                month: Number(today.getMonth()),
                day: Number(today.getDate()),
                year: Number(today.getFullYear()),
                src: null
            });

            setStars(0);
      
            window.location.reload();
            
        }

        else {
            // Catch the 400 validation error sent by your backend
            console.log("Server validation error:", data);
            setResult(data.message || "Bad request - check your inputs");
        }
        } catch (error) {
            console.error("Submission error:", error);
            setResult("Network error or server unavailable.");
        }
        
    }

    const handleChange = (e) => {
        const name = e.target.name;
        let value = e.target.value;

        if (name == "stars") {
            value = Number(value);
            setStars(value);
        }

        setBody((prev) => ( {...prev, [name]: value} ))
    }

    const handleImgChange = (e) => {
        const name = e.target.name;
        const value = e.target.files[0];

        setBody((prev) => ( {...prev, [name]: value} ))
    }

  return (
    <section className="edit">
        <form className="container overflow" onSubmit={FormSubmission}>
            <h2>Want to Make Edits?</h2>

            <div className="form overflow">

                <div className="form-inputs form-column mb-center">
                    <h3>Status: {result}</h3>
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name='name' value={body.name || ""} onChange={(e) => {handleChange(e)}} placeholder="Your name"/>

                        <label htmlFor="link">Link</label>
                        <input type="text" id="link" name='link' value={body.link || ""} onChange={(e) => {handleChange(e)}} placeholder="Restaurant link"/>

                        <label htmlFor="restaurant">Restaurant</label>
                        <input type="text" id="restaurant" name='restaurant' value={body.restaurant || ""} onChange={(e) => {handleChange(e)}} placeholder="Name of Restaurant"/>

                        <label htmlFor="review">Review</label>
                        <textarea name='review' value={body.review || ""} id="review" onChange={(e) => {handleChange(e)}} placeholder="Your review..."></textarea>

                        
                    </div>
                </div>

                <div className="flex evenly w-100">
                    <div className="upload-column flex flex-column flex-center">
                        <div className='img-upload img-div'>
                            {(body.src != null) ? <img src= {body.src != null ? URL.createObjectURL(body.src) : ""} alt=''/> : <></>}
                            <input type='file' id='src' name='src' accept='image/' onChange={handleImgChange} placeholder='+' />
                        </div>
                    </div>

                    <div className="rating-column flex flex-column flex-center">
                        <h3 id="star-h">{stars} Stars</h3>
                        <div className="rating-stars flex no-col" >
                            <button value="1" type="button" name='stars' onClick={handleChange}>★</button>
                            <button value="2" type="button" name='stars' onClick={handleChange}>★</button>
                            <button value="3" type="button" name='stars' onClick={handleChange}>★</button>
                            <button value="4" type="button" name='stars' onClick={handleChange}>★</button>
                            <button value="5" type="button" name='stars' onClick={handleChange}>★</button>
                        </div>
                    </div>
                </div>
                
                <div className='flex center w-100'>
                    <button className="submit center" type="submit">Edit Review</button>
                </div>
                

            </div>
        </form>
    </section>
  )
}

export default Edit