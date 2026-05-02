import React from 'react'
import { useContext } from 'react'
import { SubjectContext } from './ContextData'

export const Subject = () => {

    const subject = useContext(SubjectContext)
    return (
        <div style={{ backgroundColor: "green", padding: '10px' }}>
            <h3>Subject is : {subject} </h3>
        </div>
    )
}
