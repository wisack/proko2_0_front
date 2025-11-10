import { Container } from 'react-bootstrap'

const ManuaalitPage = ({ user, trans }) => {

    
    return (
        <Container className="rootdiv supergroups-container" style={{ marginTop: '75px' }}>
            {user.role === 'superpro' || user.role === 'pro' && ( <h2>PROKOn käyttäjämanuaali PDF-muodossa</h2>)}
            {user.role === 'kummi' && ( <h2>Download PROKO manual as PDF</h2>)}
            {user.role === 'superpro' && (
                <div>
                <a href="/superpro.pdf" download="superpro.pdf">
                Supertuutori manuaali suomeksi.
            </a>
            <br />
            <a href="/superproEN.pdf" download="superproEN.pdf">
                Supertutor manual in English.
            </a>
            </div>
        )
            }
            {user.role === 'kummi' && (<a href="/tutorEN.pdf" download="tutorEN.pdf">
                PROKO manual.
            </a>)}
            {user.role === 'pro' && (<a href="/tuutori.pdf" download="tuutori.pdf">
                PROKO manuaali.
            </a>)}
        </Container>
    )
}

export default ManuaalitPage;