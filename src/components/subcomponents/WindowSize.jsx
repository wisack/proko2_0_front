import {useEffect, useState} from 'react'

const UseWindowSize = () => {
    const [size, setSize] = useState([window.innerWidth, window.innerHeight]);
    useEffect(() => {
        const windowResizeCallback = () => { setSize([window.innerWidth, window.innerHeight])}
        window.addEventListener("resize", windowResizeCallback)

        return () => {
            window.removeEventListener("resize", windowResizeCallback)
        }
    }, [])
    return size
}
export const UseWindowWidth = () => {
    const [width, setWidth] = useState(window.innerWidth);
    useEffect(() => {
        const windowResizeCallback = () => { setWidth(window.innerWidth)};
        window.addEventListener("resize", windowResizeCallback)

        return () => {
            window.removeEventListener("resize", windowResizeCallback)
        }
    }, [])
    return width;

}

export default UseWindowSize;

