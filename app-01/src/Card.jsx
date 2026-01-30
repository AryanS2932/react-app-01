import React from 'react'
import "./Card.css"

const Card = (props) => {
    return (
        <>
            <div className="container">
                <div className="header">
                    <img src={props.url} alt="Profile" />
                    <h2>{props.name}</h2>
                </div>
                <div className="center">
                    <h3>{props.location}</h3>
                    <h3>{props.post}</h3>
                </div>
                <div className="footer">
                    <button id='1'>Message</button>
                    <button id='two'>Following</button>
                </div>
            </div>
        </>
    )
}

export default Card