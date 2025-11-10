import {useEffect, useState, useReducer} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { Link } from 'react-router-dom'
import {Bar} from "react-chartjs-2";


//components
import DropDownYearMenu from "../../subcomponents/DropDownYearMenu.jsx";
import InlineLoading from "../../subcomponents/NicerLoading.jsx";
import TabSelection from "../../subcomponents/TabSelection.jsx";
import {UseWindowWidth} from "../../subcomponents/WindowSize.jsx";

//services
import {getArchiveByYear} from "../../../services/superPro.js";

import {updateArchive, isArchiveLoaded,
        updateArchiveRequest, isArchiveRequested,
        getLoadedArchive, getArchiveRequest} from "../../../reducers/archiveReducer.js";

//utils
import { getColors_good_ok_bad,
         getColors_total_avg,
         getColors_min_max,
         getBorderColors_good_ok_bad,
         getBorderColors_total_avg,
         getBorderColors_min_max,

         getAdjustedContainerSize,
         getCurrentActiveYearForStatistics,
         getMinYearForStatistics,
         getMaxYearForStatistics,
         getTranslationTable,
         translateWord,
       } from '../../../utils/functions';

import "./occasionCardStats.css";

const getRoleCount = (counts, role) => {
    return counts[role + "_lkm"]
}

const commonOptions_barChart = {
    maintainAspectRatio: false,
    elements: {
        bar: {
            borderWidth: 2,
        },
    },
    animation: {
        duration: 0,
    },
    layout:{
        padding:{
            bottom: 60,
        }
    },
    scales: {
        y: {
            stacked: true,
        },
        x: {
            stacked: true,
        }
    },
    indexAxis: "y",
}
const x_limit_options_barChart = {
    scales:{
        y: {
            stacked: true,
        },
        x: {
            stacked: true,
            max: 100,
        }
    }
}

const CompletionBarChart = ({card, archiveExtras}) => {
    const trans = getTranslationTable();
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 4}px`
    const chartTitle = translateWord(trans, "SuorituksetJakauma");

    //----------------------------------------    
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const datasetIndex = it.datasetIndex;
                            const dataIndex = it.dataIndex;
                            const science = card.perScience[dataIndex];                            
                            const roleCount =  getRoleCount(archiveExtras.perScience[science.science], card.expected_role);
                            
                            const alkuperainen_lkm = science.palautukset_lkm - science.muokkaukset_lkm;
                            const muokattu_lkm = science.muokkaukset_lkm;
                            const eiSuoritettu_lkm = roleCount - (alkuperainen_lkm + muokattu_lkm);
                            
                            return `${it.dataset.label}: ${it.raw.toFixed(0)}% (${[alkuperainen_lkm, muokattu_lkm, eiSuoritettu_lkm][datasetIndex]} / ${roleCount})`;
                        }catch(error){
                            console.log(error)
                            return `${it.dataset.label}: ${it.formattedValue}`;
                        }
                    }
                }
            },
        }
    };

    const alkuperainen_lkm = card.perScience.map(it => (it.palautukset_lkm - it.muokkaukset_lkm)  / getRoleCount(archiveExtras.perScience[it.science], card.expected_role) * 100);
    const muokattu_lkm = card.perScience.map(it => it.muokkaukset_lkm / getRoleCount(archiveExtras.perScience[it.science], card.expected_role) * 100);
    const eiSuoritettu_lkm = alkuperainen_lkm.map((it, idx) => 100 - (it + muokattu_lkm[idx])); 
    
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: translateWord(trans, "suoritettu_alkuperainen"),
                data: alkuperainen_lkm,
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            }, 
            {
                label: translateWord(trans, "suoritettu_muokattu"),
                data: muokattu_lkm,
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "ei_suoritettu"),
                data: eiSuoritettu_lkm,
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            },            
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
const HoursBarChart = ({card}) => {
    const trans = getTranslationTable();
    const colors = getColors_total_avg();
    const colors_min_max = getColors_min_max();

    const borderColors = getBorderColors_total_avg();
    const borderColors_min_max = getBorderColors_min_max();


    
    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 5}px`
    const chartTitle = translateWord(trans, "OhjauskerranKesto");
    //----------------------------------------
    const options = {
        ...commonOptions_barChart,
        scales: { y: { stacked: false },
                  x: { stacked: false },
                },        
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        const value = it.raw;
                        const hours = value.toFixed(0);
                        const minutes = (value % 1.0 * 60).toFixed(0);
                        return `${it.dataset.label}: ${hours}h ${minutes}min`
                    }
                    
                }
            },
        }
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: "min",
                data: card.perScience.map(it => it.kesto_min / 60),
                backgroundColor: colors_min_max[0],
                borderColor: borderColors_min_max[0],
                barThickness: barThickness,
            },
            {
                label: "max",
                data: card.perScience.map(it => it.kesto_max / 60),
                backgroundColor: colors_min_max[1],
                borderColor: borderColors_min_max[1],
                barThickness: barThickness,
            },
            {
                label: "avg",
                data: card.perScience.map(it => it.kesto_yht / it.palautukset_lkm / 60),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            }, 
            {
                label: "total",
                data: card.perScience.map(it => it.kesto_yht / 60),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
const ParticipationBarChart = ({card}) => {
    const trans = getTranslationTable();
    const colors = getColors_total_avg();
    const colors_min_max = getColors_min_max();

    const borderColors = getBorderColors_total_avg();
    const borderColors_min_max = getBorderColors_min_max();

        
    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 5}px`
    const chartTitle = translateWord(trans, "OpiskelijoidenOsallistuminen");
    //----------------------------------------
    const options = {
        ...commonOptions_barChart,
        scales: { y: { stacked: false },
                  x: { stacked: false },
                },
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: "min",
                data: card.perScience.map(it => it.paikalla_min),
                backgroundColor: colors_min_max[0],
                borderColor: borderColors_min_max[0],
                barThickness: barThickness,
            },
            {
                label: "max",
                data: card.perScience.map(it => it.paikalla_max),
                backgroundColor: colors_min_max[1],
                borderColor: borderColors_min_max[1],
                barThickness: barThickness,
            },
            {
                label: "avg",
                data: card.perScience.map(it => it.paikalla_lkm / it.palautukset_lkm),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            }, 
            {
                label: "total",
                data: card.perScience.map(it => it.paikalla_lkm),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
const FeedbackBarChart = ({card, archiveExtras}) => {
    const trans = getTranslationTable();
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 4}px`
    const chartTitle = translateWord(trans, "PalauteJakauma");
    //----------------------------------------
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const palaute = card.perScience[it.dataIndex].palaute
                            const palaute_lkm = palaute.good + palaute.ok + palaute.needsimproving;
                            const mapped = ["good", "ok", "needsimproving"]; //For accessing the number, don't translate this
                            return it.dataset.label + ": " + it.parsed.x.toFixed(0) + `% (${ palaute[mapped[it.datasetIndex]]}/${palaute_lkm})`;
                        }catch(error){
                            return "???"
                        }
                    }
                }
            },
        }
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [            
            {
                label: translateWord(trans, "hyva_palaute"),
                data: card.perScience.map(it => it.palaute.good / (it.palaute.good + it.palaute.ok + it.palaute.needsimproving) * 100),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "ok_palaute"),
                data: card.perScience.map(it => it.palaute.ok / (it.palaute.good + it.palaute.ok + it.palaute.needsimproving) * 100),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "huono_palaute"),
                data: card.perScience.map(it => it.palaute.needsimproving / (it.palaute.good + it.palaute.ok + it.palaute.needsimproving) * 100),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            }
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};

const CardSelectionBarChart = ({cards, groups, windowWidth, selectCardCallback, archiveExtras}) => {
    const trans = getTranslationTable();
    const barThickness = 20;
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    const height = `${(cards?.length + 2) * barThickness * 2}px`
    const roleCounts = {
        "pro" : archiveExtras?.pro_lkm,
        "fmpro" : archiveExtras?.fmpro_lkm,
        "kummi" : archiveExtras?.kummi_lkm,
    }
    const palautukset = cards?.map(card => card.perScience.reduce((res, it) => (it.palautukset_lkm - it.muokkaukset_lkm + res), 0));
    const muokatut = cards?.map((card, index) => card.perScience.reduce((res, it) => (it.muokkaukset_lkm + res), 0));
    //----------------------------------------
    const data =  {
        labels: cards?.map(card => card.alkuperainenKortti.otsikko),
        datasets: [
            {
                label: translateWord(trans, "suoritettu_alkuperainen"),
                data: cards?.map(card => card.perScience.reduce((res, it) => (it.palautukset_lkm - it.muokkaukset_lkm + res), 0)/ roleCounts[card.expected_role] * 100),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "suoritettu_muokattu"),
                data: cards?.map((card, index) => card.perScience.reduce((res, it) => (it.muokkaukset_lkm + res), 0) / roleCounts[card.expected_role] * 100),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "ei_suoritettu"),
                data: cards?.map((card, index) => Math.max(roleCounts[card.expected_role] - (palautukset[index] + muokatut[index]) , 0) / roleCounts[card.expected_role] * 100),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            },
            
        ]
    };
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        onClick: function(it){
            try{
                const activePoints = it.chart.getElementsAtEventForMode(it, 'nearest', {
                    intersect: true
                }, false)
                
                const idx = activePoints[0].index;
                selectCardCallback(cards[idx]);
            }catch(error){
            }
        },
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const datasetIndex = it.datasetIndex;
                            const dataIndex = it.dataIndex;
                            
                            const card = cards[datasetIndex];
                            const palautukset_lkm = palautukset[dataIndex];
                            const muokatut_lkm = muokatut[dataIndex];
                            const poistetut_lkm = roleCounts[card.expected_role] - (palautukset_lkm + muokatut_lkm);
                                                        
                            return `${it.dataset.label}: ${it.raw.toFixed(0)}% (${[palautukset_lkm, muokatut_lkm, poistetut_lkm][datasetIndex]} / ${roleCounts[card.expected_role]})`;
                        }catch(error){
                            return `${it.dataset.label}: ${it.formattedValue}`;
                        }
                    }
                }
            },
        }
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <Bar options={options} data={data}/>
        </div>
    );
};
const FeedbackOverview = ({feedbacks, windowWidth, isActiveYear}) => {
    if(!feedbacks)
        return null;

    const trans = getTranslationTable();

    return(
        <>
            {feedbacks.map((perOccasion) => perOccasion.feedbacktexts.map( it => {
                if(isActiveYear)
                    return (
                        <div className="groupOverview_SingleFeedbackContainer groupOverview_SingleFeedbackContainer_Extended">
                            <p>{it}</p>
                            <Link to={`ohjauskerrat/${perOccasion.occasion_id}`}>{trans['Korttiin']}</Link> 
                        </div>
                    )
                return(
                    <div className="groupOverview_SingleFeedbackContainer">
                        <p>{it}</p>
                    </div>)
            }))
            }
        </>
    )
    
    
};

const CardTopicModificationBarChart = ({card, topicIdx}) => {
    const trans = getTranslationTable();
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 4}px`
    const chartTitle = translateWord(trans, "MuokkausInfoJakauma");
    //----------------------------------------    
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const datasetIndex = it.datasetIndex;
                            const dataIndex = it.dataIndex;
                            const science = card.perScience[dataIndex];

                            const eiMuokattu_lkm = science.palautukset_lkm - science.aiheet[topicIdx].muokattu_lkm - science.aiheet[topicIdx].poistettu_lkm;
                            const muokattu_lkm =  science.aiheet[topicIdx].muokattu_lkm;
                            const poistettu_lkm =  science.aiheet[topicIdx].poistettu_lkm;
                            return `${it.dataset.label}: ${it.raw}% (${[eiMuokattu_lkm, muokattu_lkm, poistettu_lkm][datasetIndex]} / ${science.palautukset_lkm})`;
                        }catch(error){
                            return "???";
                        }
                    }
                }
            }
        }
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: translateWord(trans, "ei_muokattu"),
                data: card?.perScience.map(it => (((it.palautukset_lkm - it.aiheet[topicIdx].muokattu_lkm - it.aiheet[topicIdx].poistettu_lkm) / it.palautukset_lkm * 100).toFixed(0))),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            }, 
            
            {
                label: translateWord(trans, "muokattu"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].muokattu_lkm / it.palautukset_lkm * 100).toFixed(0)),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            }, 
            {
                label: translateWord(trans, "poistettu"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].poistettu_lkm / it.palautukset_lkm * 100).toFixed(0)),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            }, 
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
const CardTaskModificationBarChart = ({card, taskIdx, topicIdx}) => {
    const trans = getTranslationTable();
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 4}px`
    const chartTitle = translateWord(trans, "MuokkausInfoJakauma");
    //----------------------------------------
    
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const datasetIndex = it.datasetIndex;
                            const dataIndex = it.dataIndex;
                            const science = card.perScience[dataIndex];

                            const eiMuokattu_lkm = science.palautukset_lkm - science.aiheet[topicIdx].aiheet[taskIdx].muokattu_lkm - science.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm;
                            const muokattu_lkm =  science.aiheet[topicIdx].aiheet[taskIdx].muokattu_lkm;
                            const poistettu_lkm =  science.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm;
                            return `${it.dataset.label}: ${it.raw}% (${[eiMuokattu_lkm, muokattu_lkm, poistettu_lkm][datasetIndex]} / ${science.palautukset_lkm})`;
                        }catch(error){
                            return "???";
                        }
                    }
                }
            }
        }
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: translateWord(trans, "ei_muokattu"),
                data: card?.perScience.map(it => (((it.palautukset_lkm - it.aiheet[topicIdx].aiheet[taskIdx].muokattu_lkm - it.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm) / it.palautukset_lkm * 100).toFixed(0))),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            }, 
            
            {
                label: translateWord(trans, "muokattu"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].aiheet[taskIdx].muokattu_lkm / it.palautukset_lkm * 100).toFixed(0)),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            }, 
            {
                label: translateWord(trans, "poistettu"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm / it.palautukset_lkm * 100).toFixed(0)),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            }, 
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
const CardTaskCompletionBarChart = ({card, taskIdx, topicIdx}) => {
    const trans = getTranslationTable();
    
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad(); 

    const barThickness = 20;
    const height = `${(card?.perScience.length + 2) * barThickness * 4}px`
    const chartTitle = translateWord(trans, "SuoritusInfoJakauma");
    //----------------------------------------    
    const options = {
        ...commonOptions_barChart,
        ...x_limit_options_barChart,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const datasetIndex = it.datasetIndex;
                            const dataIndex = it.dataIndex;
                            const science = card.perScience[dataIndex];

                            const suoritettu_lkm = science.aiheet[topicIdx].aiheet[taskIdx].suoritettu_lkm;
                            const poistettu_lkm =  science.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm;
                            const eiSuoritettu_lkm =  science.palautukset_lkm - (science.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm + science.aiheet[topicIdx].aiheet[taskIdx].suoritettu_lkm);
                            return `${it.dataset.label}: ${it.raw.toFixed(0)}% (${[suoritettu_lkm, eiSuoritettu_lkm, poistettu_lkm][datasetIndex]} / ${science.palautukset_lkm})`;
                        }catch(error){
                            return "???";
                        }
                    }
                }
            }
        }
    };
    const data =  {
        labels: card.perScience.map(it => translateWord(trans, it.science)),
        datasets: [
            {
                label: translateWord(trans, "suoritettu_kaikki"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].aiheet[taskIdx].suoritettu_lkm / it.palautukset_lkm * 100)),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "ei_suoritettu"),
                data: card?.perScience.map(it => (100 - (it.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm + it.aiheet[topicIdx].aiheet[taskIdx].suoritettu_lkm) / it.palautukset_lkm * 100)),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: translateWord(trans, "ei_suoritettu_poistettu"),
                data: card?.perScience.map(it => (it.aiheet[topicIdx].aiheet[taskIdx].poistettu_lkm / it.palautukset_lkm * 100)),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            },
            
        ]
    };
    return(
        <div className="occasionCardStats_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="occasionCardStats_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    );
};
//----------------------------------------
//Tabs
const CardStats = ({card, groups, archiveExtras}) => {
    return(
        <>
            <CompletionBarChart card={card} archiveExtras={archiveExtras}  />
            <HoursBarChart card={card}/>
            <ParticipationBarChart card={card}/>           
        </>
    );
};
const CardFeedback = ({card, archiveExtras, windowWidth}) => {
    const [tabs, setTabs] = useState([]);//
    const [selectedScience, setSelectedScience] = useState(tabs[0]);
    
    const [feedbacks, setFeedbacks] = useReducer((state, action) => {
        return card?.perScience.find(it => it.science === selectedScience)?.palaute.feedbacktexts_perOccasion.reduce((res, perOccasion) => [...res, perOccasion],[]);
    },[]);

    const handleScienceSelection = (tab) => {
        setSelectedScience(tab);
        setFeedbacks();
    }

    //Update feedback texts when card changes
    
    useEffect(() => {
        setTabs(card.perScience.map(it => it.palaute.feedbacktexts_perOccasion?.length ? it.science : undefined).filter(it => it));
    }, [card])

    useEffect(() => {
        handleScienceSelection(tabs[0]);
    }, [tabs]);
    
    return(
        <>
            <FeedbackBarChart card={card}  archiveExtras={archiveExtras} />
            <TabSelection tabs={tabs}
                          windowWidth={windowWidth}
                          setTabCallback={tab => handleScienceSelection(tab)}
                          selectedTab={selectedScience}
                          
            />
            <FeedbackOverview feedbacks={feedbacks}
                              windowWidth={windowWidth}
                              isActiveYear={card.vuosi === getCurrentActiveYearForStatistics()}
            /> 
        </>
    );
};
const CardContentTask = ({card, task, taskIdx, topicIdx}) => {
    return (
        <div className="occasionCardStats_CardContent_TaskContainer">         
            <div className="occasionCardStats_CardContent_TaskTextContainer">
                <div className="occasionCardStats_CardContent_TaskText">
                    <p>{task.aihe}</p>
                </div>
                <div className="occasionCardStats_CardContent_TaskText">
                    <p>{task.ohje}</p>
                </div>
            </div>
            <div className="occasionCardStats_CardContent_TasksBarChartContainer">
                <CardTaskModificationBarChart card={card} topicIdx={topicIdx} taskIdx={taskIdx}/>
                <CardTaskCompletionBarChart card={card} topicIdx={topicIdx} taskIdx={taskIdx}/>
            </div>
        </div>
    );
}
const CardContentTopic = ({card, topic, topicIdx}) => {
    
    return (
        <div className="occasionCardStats_CardContent_TopicContainer">
            <div className="occasionCardStats_CardContent_TopicHeaderContainer">
                <h3 className="occasionCardStats_CardContent_TopicHeader">
                    {topic.alaotsikko}
                </h3>
            </div>
            <CardTopicModificationBarChart card={card} topicIdx={topicIdx}/>
            
            {topic.aiheet.map((task, taskIdx) => <CardContentTask card={card} task={task} taskIdx={taskIdx} topicIdx={topicIdx}/>)}
        </div>
    );
}
const CardContent = ({card, windowWidth}) => {
    return(
        <>
            {
                card.alkuperainenKortti.aiheet.map((topic, topicIdx) =>
                    <>
                        <CardContentTopic card={card} topic={topic} topicIdx={topicIdx}/>
                        <div className="occasionCardStats_CardContent_TaskDivider"/>
                    </>
                )
            }
        </>
    );
};

const CardExtraTopics = ({card, windowWidth}) => {
    const isActiveYear = card?.vuosi === getCurrentActiveYearForStatistics();
    const trans = getTranslationTable();
    const [selectedScience, setSelectedScience] = useState("");
    const [tabs, setTabs] = useReducer((state,  action) => {
        let result = [];
        result = card.perScience.map(it => it.lisaAiheet?.length? it.science : undefined);
        result = result.filter(it => it !== undefined)
        return result;        
    },[]);
    const [aiheet, setAiheet] = useReducer((state, action) => {
        let result = [];
        card.perScience.forEach((it) => {
            if(it.science === selectedScience){
                return it.lisaAiheet?.forEach((perOccasion) => {
                    result = [...result, perOccasion];
                });
            }
        });
        return result;
    }, []);

    useEffect(() => {
        setTabs();
    }, [card]);
    
    useEffect(() => {
        setSelectedScience(tabs?.[0]);
        setAiheet();
    }, [tabs])

    const handleScienceChange = (it, idx) => {
        setSelectedScience(it)
        setAiheet();
        setTabs();
    }
    
    return (
        <>
            
            {card &&
             <TabSelection
                 tabs={tabs}
                 windowWidth={windowWidth}
                 setTabCallback={handleScienceChange}
                 selectedTab={selectedScience}
             />
            }
            
            {
                aiheet?.map(perOccasion => {
                    const occasion_id = perOccasion.occasion_id;

                    return perOccasion.lisaAiheet?.map(it => {
                        if(isActiveYear){
                            return (
                                <div className="groupOverview_SingleFeedbackContainer groupOverview_SingleFeedbackContainer_Extended">
                                    <p>{it}</p>
                                    <Link to={`ohjauskerrat/${occasion_id}`}>{trans['Korttiin']}</Link> 
                                </div>
                            )
                        }
                        return(
                            <div className="groupOverview_SingleFeedbackContainer">
                                <p>{it}</p>
                            </div>)
                    })
                })
            }
        </>
    )
};
const CardModifications = ({card, windowWidth}) => {
    const isActiveYear = card?.vuosi === getCurrentActiveYearForStatistics();
    const trans = getTranslationTable();
    
    const [selectedScience, setSelectedScience] = useState("");
    const [tabs, setTabs] = useReducer((state,  action) => {
        let result = [];
        result = card.perScience.map(it => it.muokkaukset?.length? it.science : undefined);
        result = result.filter(it => it !== undefined)

        return result;        
    },[]);
    const [muokkaukset, setMuokkaukset] = useReducer((state, action) => {
        let result = [];
        card.perScience.forEach((it) => {
            if(it.science === selectedScience){
                return it.muokkaukset?.forEach((perOccasion) => {
                    result = [...result, perOccasion];
                });
            }
        });
        return result;
    }, []);

    useEffect(() => {
        setTabs();
    }, [card]);
    
    useEffect(() => {
        setSelectedScience(tabs?.[0]);
        setMuokkaukset();
    }, [tabs])

    const handleScienceChange = (it, idx) => {
        setSelectedScience(it)
        setMuokkaukset();
    }
    return (
        <>
            
            {card &&
             <TabSelection
                 tabs={tabs}
                 windowWidth={windowWidth}
                 setTabCallback={handleScienceChange}
                 selectedTab={selectedScience}
             />
            }
            
            {
                muokkaukset?.map(it => {                    
                    const occasion_id = it.occasion_id;
                    if(isActiveYear){
                        return (
                            <div className="groupOverview_SingleFeedbackContainer groupOverview_SingleFeedbackContainer_Extended">
                                <p>{it.muokkaus}</p>
                                <Link to={`ohjauskerrat/${occasion_id}`}>{trans['Korttiin']}</Link> 
                            </div>
                        )
                    }
                    return(
                        <div className="groupOverview_SingleFeedbackContainer">
                            <p>{it.muokkaus}</p>
                            </div>)
                
                })
            }
        </>
    )
};
//end of Tabs
const CardDetailedInfo = ({card, groups, windowWidth, archiveExtras}) => {
    const tabs = ["Tilastot", "Palaute", "Sisalto", "lisaksikaydyt", "Muokkaukset"];

    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    return (
        <div className="occasionCardStats_CardDetailedInfoContainer">
            <div className="occasionCardStats_CardContent_CardHeaderContainer">
                <h2 className="occasionCardStats_CardContent_CardHeader">
                    {card.alkuperainenKortti.otsikko}
                </h2>
            </div>
            <TabSelection tabs={tabs}
                          windowWidth={windowWidth}
                          setTabCallback={tab => setSelectedTab(tab)}
                          selectedTab={selectedTab}/>
            <div className="occasionCardStats_CardDetailedInfo">
                {selectedTab === tabs[0] && <CardStats card={card} groups={groups} archiveExtras={archiveExtras}/>}
                {selectedTab === tabs[1] && <CardFeedback card={card} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth}/>}
                {selectedTab === tabs[2] && <CardContent card={card} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth}/>}
                {selectedTab === tabs[3] && <CardExtraTopics card={card} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth}/>}
                {selectedTab === tabs[4] && <CardModifications card={card} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth}/>}
            </div>
        </div>
    );
};
//----------------------------------------
const OccasionCardStatsView = () => {
    const windowWidth = UseWindowWidth();
    
    const dispatch = useDispatch();
    const globalArchive = useSelector(state => state.archives);
    
    const [allCards, setAllCards] = useState();
    const [filteredCards, setFilteredCards] = useState();
    const [groups, setGroups] = useState();
    const [archiveExtras, setArchiveExtras] = useState();
    const [selectedYear, setSelectedYear] = useState(getCurrentActiveYearForStatistics());
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCard, setSelectedCard] = useState();
    const [selectedRole, setSelectedRole] = useState("pro");
    const trans = getTranslationTable();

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
            setAllCards(result.cards);
            setGroups(result.groups);
            setArchiveExtras(result.extra);
            setIsLoading(false);
        };
        
        loadArchiveData(selectedYear);
    }, [dispatch, globalArchive, allCards, selectedYear]);

    useEffect(() => {
        setFilteredCards(allCards?.filter(it => it.expected_role === selectedRole));
        
    }, [allCards, selectedRole]);
    
    const handleYearSelection = (year) => {
        if(selectedYear === year)
            return;
        setSelectedYear(year);
        setAllCards([]);
        setGroups([]);
        setSelectedCard(undefined);
    };
    const handleRoleChange = (role) => {
        if(role === selectedRole)
            return;
        setSelectedRole(role);        
    };
    const handleCardSelection = (card) => {
        setSelectedCard(card);
    };
    return (
        <div className="occasionCardStats_Full">
            <div className="occasionCardStats_MainContainer">
                <DropDownYearMenu
                    buttonTitle={selectedYear}
                    setYearCallback={handleYearSelection}
                    minYear={getMinYearForStatistics()}
                    maxYear={getMaxYearForStatistics()}/>
                <InlineLoading isLoading={isLoading} title={"Loading"}/>
                {!isLoading &&
                 <>
                     <div className="groupOverview_HeaderContainer">
                         { <TabSelection
                               tabs={["pro", "kummi"]}
                               windowWidth={windowWidth}
                               setTabCallback={handleRoleChange}
                               selectedTab={selectedRole}
                           />
                         }
                         <h2 className={getAdjustedContainerSize("groupOverview_HeaderText", windowWidth)}>{trans[selectedRole]}</h2>
                     </div>
                     <CardSelectionBarChart cards={filteredCards} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth} selectCardCallback={handleCardSelection}/>
                     <div className="occasionCardStats_CardContent_TaskDivider"/>
                     {selectedCard && <CardDetailedInfo card={selectedCard} groups={groups} archiveExtras={archiveExtras} windowWidth={windowWidth}/>}
                 </>
                }
            </div>
        </div>
    );
};
export default OccasionCardStatsView;
