import { Container, Table } from 'react-bootstrap'
import {translator} from '../utils/languages'
const trans = translator('en')
const PrivacyPolicy = () => {

    return (
        <Container className="rootdiv supergroups-container">
            <h2>PROKO GROUP GUIDANCE APPLICATION PRIVACY POLICY</h2>
            Updated 7.7.2021 (Unofficial translation)
            <Table style={{ backgroundColor: "rgba(242,242,242, 0.2)" }}>
                <tbody>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            This privacy policy explains why the {trans['yliopisto']} processes your personal data when offering a
                            PROKO application via a web browser. Please read this Privacy Policy carefully before using
                            the application.
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Key areas of this Privacy Policy include:
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            <ul>
                                <li>The personal information we collect and the reasons we collect personal information</li>
                                <li>Use of information collected</li>
                                <li>Information sharing</li>
                                <li>Information storing time</li>
                                <li>Your rights to information about you</li>
                            </ul>
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">1.  The registrar</th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            PROKO is an application developed for the use of the Faculty of Information and Electrical Engineering of the University of Oulu. The idea is to unify and streamline the faculty's group guidance by digitizing the guidance cards and reporting tools. The application
                            allows users to perform guidance sessions and return the cards used in them, in digital format. In addition to this, users can monitor students progress in tutoring.<br></br>
                            <br></br>
                            The registrar of the personal data required for the management and provision of the application is the University of Oulu.
                            <br></br><br></br>
                            Contact details of the registrar:
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td" style={{ paddingLeft: 60 }}>
                            University of Oulu
                            <br></br><br></br>
                            Address: Pentti Kaiteran katu 1
                            <br></br><br></br>
                            90570 OULU
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Contact information of the Data Protection Officer of the University of Oulu: dpo(at)oulu.fi
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            The Faculty of Information and Electrical Engineering of the University of Oulu (hereinafter "we", "us" or "our") practically manages and processes all personal data processed in the application.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            2.  Processing of personal information
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            The faculty collects the personal information of students who have agreed to become guidance tutors from the faculty register. Usually, the personal information we process is collected in connection with the recruitment of group guidance. The personal information we collect is the following information related to the use of the application, which may be associated with you.
                            <br></br><br></br>
                            -Name
                            <br></br><br></br>
                            -Study-program
                            <br></br><br></br>
                            -Username
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            3.  Purpose and legal grounds for the processing of personal data.
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            We process personal data for the following purposes:
                        </td>
                    </tr>
                    <tr>
                        <td className="lisäaihe-td">
                            1.
                        </td>
                        <td className="lisäaihe-td">
                            Providing and managing the application
                            <br></br><br></br>
                            We process personal information primarily to be able to provide and manage the application. The legal basis for information processing is that the University of Oulu processes personal information in order to carry out its tasks provided for in the University Act. Here is more information: <a href="https://www.oulu.fi/yliopisto/tietosuojailmoitus">https://www.oulu.fi/yliopisto/tietosuojailmoitus</a>. We only process the amount of personal information necessary to fulfill our purpose. The personal information we process
                            is listed in Chapter 2 of this policy.
                        </td>
                    </tr>
                    <tr>
                        <td className="lisäaihe-td">
                            2.
                        </td>
                        <td className="lisäaihe-td">
                            We ensure that the data protection of the application complies with the requirements of
                            Article 32 of the General EU Data Protection Regulation (679/2016) (hereinafter “GDPR”). All
                            data stored in the database will be stored in EU / EEA countries.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2">
                            4.  Storing the personal information
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2">
                            The application uses the MongoDB Atlas cloud service as a database for secure data storage.
                            <br></br><br></br>
                            Your personal data will only be kept for as long as is necessary to fulfill the purposes defined in
                            Chapter 3. The main principle is that the data is processed for as long as the group guidance
                            period requires.
                            <br></br><br></br>
                            Once the group guidance period has been completed for all instructors, all personal
                            information will be deleted from the database.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            5.  Your rights
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            You have the right to access the personal information we process about you. You can view your personal
                            information and edit your password at any time on the "Settings" page of the app. Certain information
                            is necessary to fulfill the purposes set out in Chapter 3. You may not modify or delete such personal
                            information. You can request a correction of your information from the person in charge of small group
                            supervision in your degree program if errors or changes occur. You can also request a restriction on
                            the processing of your personal information used in the system.
                            <br></br><br></br>
                            The registrar referred to in paragraph 1 shall be obliged to inform the parties to whom the personal
                            data have been disclosed of any rectification of the data requested by the data subject and of any
                            restrictions on the processing.
                            <br></br><br></br>
                            You have the right to make a complaint about the processing of your personal information with the Office
                            of the Data Protection Officer if you believe that the processing has violated data
                            protection legislation.
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td" style={{ paddingLeft: 60 }}>
                            Office of the Data Protection Officer<br></br>
                            Visiting address: Ratapihantie 9, 6th floor, 00520 Helsinki <br></br>
                            Postal address: PO Box 800, 00521 Helsinki <br></br>
                            Switch: 029 56 66700<br></br>
                            Fax: 029 56 66735 <br></br>
                            Email: tietosuoja@om.fi
                        </td>
                    </tr>
                </tbody>
            </Table>
        </Container>
    )
}

export default PrivacyPolicy