import { Spinner, Modal } from 'react-bootstrap'


const Loading = ({ loading, info }) => {

    if (info === 'adminpage') {
        return (
            <>
                <Modal className="my-auto" show={loading}>
                    <Modal.Body style={{ textAling: "center", verticalAlign: "middle" }}>
                        <Spinner animation="border" /> <b>Loading...</b>
                    </Modal.Body>
                </Modal>
            </>
        )
    } else if (loading) {
        return (
            <div className="d-flex justify-content-center" >
                <div className="spinner-border spinnermodel" style={{ width: "7rem", height: "7rem" }}>
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        )
    } else {
        return null
    }

}


export default Loading