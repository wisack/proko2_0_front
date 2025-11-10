
import { Spinner, Modal } from 'react-bootstrap'


export const InlineLoading = ({ isLoading, title }) => {
    if(!isLoading)
        return null;
    return (
        <div className="nicerLoading_InlineLoading">
            <p>{title}</p> 
            <div className="spinner-border nicerLoading_SpinnerIcon"/>
        </div>
    )
}
export const ModalLoading = ({isLoading, title}) => {
    if(!isLoading)
        return null;

     return (
            <>
                <Modal className="my-auto" show={isLoading}>
                    <Modal.Body style={{ textAling: "center", verticalAlign: "middle" }}>
                        <Spinner animation="border" /> <b>{title}</b>
                    </Modal.Body>
                </Modal>
            </>
        )
}


export default InlineLoading;
