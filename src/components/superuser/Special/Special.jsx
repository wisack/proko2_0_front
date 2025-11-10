import {useEffect, useState}  from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Bar, Pie } from "react-chartjs-2";
import { feedBackData,
         groupAndStudentData,
         occasionData,
         palautePoikkeamaKeskiarvosta,
         pieMinuuttikertyma,
         piePalaute,
         tuntikertymaPoikkeamaKeskiarvosta
       } from './specData.js';
import './special.css'
import { 
         getCurrentActiveYearForStatistics,
         getMinYearForStatistics,
         getMaxYearForStatistics,
} from '../../../utils/functions.js';
import {getArchiveByYear} from "../../../services/superPro.js";
import {updateArchive, isArchiveLoaded,
        updateArchiveRequest, isArchiveRequested,
        getLoadedArchive, getArchiveRequest} from "../../../reducers/archiveReducer.js";
import DropDownYearMenu from "../../subcomponents/DropDownYearMenu.jsx";
import InlineLoading from "../../subcomponents/NicerLoading.jsx";

const getAllGroupInfoFromArchive = (archiveGroups) => {
    const data = {
        totalfeedback: 0,
        totalMinutes: 0,
        totalStudents: 0,
        totalGroups: 0
    }
    for(const scienceGroups in archiveGroups){
        
        for(const group of archiveGroups[scienceGroups]){
            data.totalfeedback += group.palaute.good + group.palaute.ok + group.palaute.needsimproving;
            data.totalMinutes += group.kesto_yht;
            data.totalStudents += group.oppilaat_lkm;
        }
        data.totalGroups += archiveGroups[scienceGroups].length;
    }
    return data
}
const getPerScienceGroupInfoFromArchive = (archiveGroups) => {
    let result = [];
    for(const science in archiveGroups){
        const data = {
            good: 0,
            ok: 0,
            needsimproving: 0,
            palautteet: 0,
            minuuttikertyma: 0,
            oppilaatYht: 0,
            pidetytTilaisuudet: 0,
            ryhmia: 0,
            science: "",            
        }
        for(const group of archiveGroups[science]){
            data.good += group.palaute.good;
            data.ok += group.palaute.ok;
            data.needsimproving += group.palaute.needsimproving;
            data.palautteet += group.palaute.good + group.palaute.ok + group.palaute.needsimproving;
            data.minuuttikertyma += group.kesto_yht;
            data.oppilaatYht += group.oppilaat_lkm;
            data.pidetytTilaisuudet += group.ohjauskerrat_lkm;
        }
        data.ryhmia = archiveGroups[science].length;
        data.science = science;
        result.push(data);
    }
    result.sort((a, b) => {
        if(a.science < b.science)
            return -1;

        return 1;
    });

    
    return result;

}
const Special = ({ trans }) => {
    
    const ohje = "Voit inaktivoida/aktivoida kaikkien allaolevien kaavioiden pylväitä klikkaamalla niiden otsikoiden värikoodeja. Muut pylväät tai osuudet skaalautuvat silloin uudelleen."
    const options = {
        scales: {
            yAxes: [
                {
                    ticks: {
                        beginAtZero: false,

                    },
                },
            ],
        },
    };
    const dispatch = useDispatch();
    const globalArchive = useSelector(state => state.archives);    
    const [isLoading, setIsLoading] = useState(false);
    const [selectedYear, setSelectedYear] = useState(getCurrentActiveYearForStatistics());
    
    const [groupsdata_archive, setGroupsdata_archive] = useState([]);
    const [groupInfo, setGroupInfo] = useState(getAllGroupInfoFromArchive());
    const [scienceLabels, setScienceLabels] = useState("");

    useEffect(() => {
        setScienceLabels(groupsdata_archive.map(g => trans[g.science] ? trans[g.science] : g.science));
    }, [groupsdata_archive, trans])
    
    useEffect(() => {
        if(!selectedYear)
            return;

        setIsLoading(true);
        
        const loadArchiveData = async (year) => {
            let result;
            if(isArchiveLoaded(globalArchive, year)){

                result = getLoadedArchive(globalArchive, year);
            }else if(!isArchiveRequested(globalArchive, year)){

                const request = getArchiveByYear(year);
                dispatch(updateArchiveRequest(year, request))
                result = await request;
                dispatch(updateArchive(selectedYear, result));
            }else{ //requested

                const request = getArchiveRequest(globalArchive, year);
                result = await request;
                dispatch(updateArchive(selectedYear, result));
            }
            
            setIsLoading(false);
            setGroupInfo(getAllGroupInfoFromArchive(result.groups));
            setGroupsdata_archive(getPerScienceGroupInfoFromArchive(result.groups));
        };
        
        loadArchiveData(selectedYear);
    }, [dispatch, globalArchive, selectedYear]);

    const handleYearSelection = (year) => {
        if(selectedYear === year)
            return;

        setSelectedYear(year);
    };
    
    return (
        <div className="special_Full">
            <div className="special_MainContainer">
                <DropDownYearMenu
                    buttonTitle={selectedYear}
                    setYearCallback={handleYearSelection}
                    minYear={getMinYearForStatistics()}
                    maxYear={getMaxYearForStatistics()}/>
                
                <InlineLoading isLoading={isLoading} title={"Loading"}/>
                {!isLoading &&
                 <div>
                     <div className="prokoChart">
                         <b >{ohje}</b>
                     </div>

                     
                     <div className="prokoChart">
                         <div className="pieChart">
                             <h3 className="specialHeader">Oppilaspalautteen suhteellinen % osuus</h3>
                             <Pie data={piePalaute(scienceLabels, groupsdata_archive)}></Pie>
                         </div>
                         <div className="pieExtras">
                             <h3 className="specialHeader">Poikkeama keskiarvosta palautetta/oppilas (kpl) </h3>
                             <Bar data={palautePoikkeamaKeskiarvosta(scienceLabels, groupsdata_archive, groupInfo)} options={options} />
                         </div>
                         <p>Oppilas antanut keskimäärin {(groupInfo.totalfeedback / groupInfo.totalStudents).toFixed(2)} kpl palautetta</p>
                     </div>
                     <div className="prokoChart">
                         <div className="pieChart">
                             <h3 className="specialHeader">Tuntikertymän suhteellinen % osuus</h3>
                             <Pie data={pieMinuuttikertyma(scienceLabels, groupsdata_archive)}></Pie>
                         </div>
                         <div className="pieExtras">
                             <h3 className="specialHeader">Poikkeama keskiarvosta tuntia/ohjaaja</h3>
                             <Bar data={tuntikertymaPoikkeamaKeskiarvosta(scienceLabels, groupsdata_archive, groupInfo)} options={options} />
                         </div>
                         <p>Ohjaajalla keskimäärin {((groupInfo.totalMinutes / groupInfo.totalGroups) / 60).toFixed(2)} h pidettyjä ohjauskertoja</p>
                     </div>
                     <h3 className="specialHeader" >Pidetyt ohjaustilaisuudet</h3>
                     <div className="prokoChart">
                         <Bar
                             data={occasionData(scienceLabels, groupsdata_archive)}
                         />
                         <p>Ohjaustunteja kertynyt kaikille ohjaajille yhteensä {(groupInfo.totalMinutes / 60).toFixed(1)} tuntia.</p>
                     </div>
                     <h3 className="specialHeader">Palautteen tyyppi, kokonaismäärä ja palauteaktiivisuus</h3>
                     <div className="prokoChart">
                         <Bar
                             data={feedBackData(scienceLabels, groupsdata_archive)}
                         />
                         <p>Oppilaspalautteita yhteensä {groupInfo.totalfeedback} kpl</p>
                     </div>
                     <h3 className="specialHeader">Ryhmät ja oppilaat</h3>
                     <div className="prokoChart">
                         <Bar
                             data={groupAndStudentData(scienceLabels, groupsdata_archive)}
                         />
                         <p>Ohjaajia yhteensä {groupInfo.totalGroups} kpl. Oppilaita yhteensä {groupInfo.totalStudents} kpl.</p>
                     </div>
                 </div>}
            </div>
        </div>)
}
export default Special
