
import { Table } from 'react-bootstrap'

const OccasionExtras = ({ occasion, watch, kotiTehtava, setKotiTehtava, toiveet, setToiveet, trans, textFieldSizes }) => {

    const fake = () => {
        return null
    }
    const handleToiveet = (value) => {
        if (value === "") {
            sessionStorage.setItem("toiveet" + occasion.otsikko + occasion.id, "-")
        } else {
            sessionStorage.setItem("toiveet" + occasion.otsikko + occasion.id, value)
        }
        setToiveet(value)
    }
    const handleKotitehtava = (value) => {
        if (value === "") {
            sessionStorage.setItem("kotiteht" + occasion.otsikko + occasion.id, "-")
        } else {
            sessionStorage.setItem("kotiteht" + occasion.otsikko + occasion.id, value)
        }
        setKotiTehtava(value)
    }
    const getStyle = () => {
        if (watch) {
            return { width: "100%", height: 120, background: "#fff" }
        }
        return { width: "100%", height: 120 }

    }

    const kotitehtavaHandler = setKotiTehtava ? handleKotitehtava : fake
    const toiveetHandler = setToiveet ? handleToiveet : fake

    return (
        <div>
            <Table>
                <tbody>
                    <tr>
                        <td className="textarea-td"><b>{trans['toiveetTarpeet']}:</b></td>

                    </tr>
                    <tr>
                        <td className="textarea-td">
                            <div className="textAreaCounter">{toiveet.length} / {textFieldSizes.largeTextfield}</div>
                            <textarea disabled={watch}
                                maxLength={textFieldSizes.largeTextfield}
                                style={getStyle()}
                                value={toiveet}
                                onChange={({ target }) => toiveetHandler(target.value)}
                            ></textarea></td>
                    </tr>
                    <tr>
                        <td className="textarea-td" style={{ border: "0" }}><b>{trans['kotitehtOhje']}:</b></td>
                    </tr>
                    <tr>
                        <td className="textarea-td">
                            <div className="textAreaCounter">{kotiTehtava.length} / {textFieldSizes.largeTextfield}</div>
                            <textarea disabled={watch}
                                maxLength={textFieldSizes.largeTextfield}
                                style={getStyle()}
                                value={kotiTehtava}
                                onChange={({ target }) => kotitehtavaHandler(target.value)}
                            ></textarea></td>
                    </tr>

                </tbody>
            </Table>
        </div>)
}

export default OccasionExtras