import React from 'react'
import { IoMdCheckmarkCircle, IoMdCloseCircle } from "react-icons/io"



const Present = (props) => {
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false

    if (props.kerta.paikalla)
        return (
            <td style={{ background: punaviher ? "blue" : "green", textAlign: "center" }} className="opinnotTd">
                <IoMdCheckmarkCircle size={28} />
            </td>
        )
    return (
        <td style={{ background: punaviher ? "orange" : "red", textAlign: "center" }} className="opinnotTd">
            <IoMdCloseCircle size={28} />
        </td>
    )
}
export default Present