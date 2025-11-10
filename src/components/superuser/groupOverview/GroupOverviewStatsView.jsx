import {useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {Popover, OverlayTrigger } from 'react-bootstrap'
import { IoMdInformationCircleOutline } from "react-icons/io"
import {Button} from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {BsFillTriangleFill, BsCircleFill, BsFillDiamondFill} from "react-icons/bs"
import { getExtras } from '../../../services/superPro.js'

import { Pie, Line, Bar} from "react-chartjs-2";
import 'chartjs-adapter-date-fns';

//components
import DropDownYearMenu from "../../subcomponents/DropDownYearMenu.jsx"
import InlineLoading from "../../subcomponents/NicerLoading.jsx"
import { UseWindowWidth } from "../../subcomponents/WindowSize.jsx"
import TabSelection from "../../subcomponents/TabSelection.jsx"
//services
import {getArchiveByYear} from "../../../services/superPro.js"
import {updateArchive, updateArchiveRequest,
        isArchiveLoaded, isArchiveRequested,
        getLoadedArchive, getArchiveRequest} from "../../../reducers/archiveReducer.js";

//utils
import {hsl_to_rgb,
        getColors_good_ok_bad,
        getColors_good_bad,
        getColors_total_avg,
        getColors_min_max,
        
        getBorderColors_good_ok_bad,
        //getBorderColors_good_bad,
        getBorderColors_total_avg,
        getBorderColors_min_max,

        getAdjustedContainerSize,
        getTranslationTable,
        wordArrTranslate,
        translateWord,
        getCurrentActiveYearForStatistics,
        getMinYearForStatistics,
        getMaxYearForStatistics,
        getUserLocale,
       } from "../../../utils/functions.js"

//styles
import "./GroupOverview.css"

//----------------------------------------

//charts
const pieBorderWidth = 2;
const barBorderWidth = 2;
const commonPieChartOptions = {
    animation: {
        duration: 0,
    },
}
const commonBarChartOptions = {
    animation: {
        duration: 0
    },
    maintainAspectRatio: false,
    layout:{
        padding: {
            bottom: 60,
        },
    },
    elements: {
        bar: {
            borderWidth: barBorderWidth,
        },
    },
}
const PieChartToolTipLabel_ToPercentage = (it) => {
    try{
        const totalCount = it.dataset.data.reduce((res, it) => res += Number(it), 0);
        const hoveredValue = Number(it.dataset.data[it.dataIndex]);
        return `${it.label}: ${(hoveredValue / totalCount * 100).toFixed(0)}% (${hoveredValue} / ${totalCount})`
    }catch(error){
        console.log(error);
        return "???";
    }
}
const PieChartToolTipLabel_AlreadyPercentage = (it) => {
    return `${it.label}: ${it.formattedValue}%`;
}
const CardInfoPieChart = ({groups}) => {
    const trans = getTranslationTable();
    const labels = wordArrTranslate(trans, ["alkuperainenKortti", "muokattuKortti", "omaKortti"]);
    const chartTitle = translateWord(trans, "KorttienJakauma");

    const result = groups.reduce((res, it) => {
        res.alkuperainen += it.alkuperaisetKortit.length
        res.muokattu += it.muokatutKortit.length
        res.oma += it.omatKortit.length
        return res
    }, {alkuperainen: 0, muokattu: 0, oma: 0})
    
    //----------------------------------------
    const options = {
        ...commonPieChartOptions,
        
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: PieChartToolTipLabel_ToPercentage,
                    
                }
            },
        }
    }
    const data = {
        labels: labels,
        datasets: [{
            data: [
                result.alkuperainen,
            result.muokattu,
                   result.oma,
            ],
            backgroundColor: getColors_good_ok_bad(),
            //borderColor: getBorderColors_good_ok_bad(),
            borderWidth: pieBorderWidth,
        }]
    };
    return (
        <div className="groupOverview_PieChart">
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <Pie options={options} data={data}></Pie>
        </div>
    )
}
const ParticipationInfoPieChart = ({groups}) => {
    const trans = getTranslationTable();
    const labels = wordArrTranslate(trans, ["paikalla", "eiPaikalla"])
    const chartTitle = translateWord(trans, "OsallistumisJakauma");
    
    const res = groups.reduce((res, it) => {
        res.participation_perc += (it.oppilaat_lkm && it.occasions.length) ? (it.paikalla_lkm / it.occasions.length) / it.oppilaat_lkm : 0;
        return res;
    }, {participation_perc: 0});

    const participated = (res.participation_perc / groups.length * 100).toFixed(0);
    
    //----------------------------------------
    const options = {
        ...commonPieChartOptions,
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: PieChartToolTipLabel_AlreadyPercentage,
                    
                }
            },
        }
    };
    const data = {
        labels: labels,
        datasets: [{
            data: [participated, 100 - participated],
            backgroundColor: getColors_good_bad(),
            //borderColor: getBorderColors_good_bad(),
            borderWidth: pieBorderWidth,
        }],
    };
    return (
        <div className="groupOverview_PieChart">
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <Pie options={options} data={data}></Pie>
        </div>
    );
}
const FeedbackInfoPieChart = ({groups}) => {
    const trans = getTranslationTable();
    const labels = wordArrTranslate(trans, ["hyva_palaute", "ok_palaute", "huono_palaute"]);
    const chartTitle = translateWord(trans, "PalauteJakauma");

    const result = groups.reduce((res, it) => {
        res.good += it.palaute.good
        res.ok += it.palaute.ok
        res.needsimproving += it.palaute.needsimproving
        return res
    }, {good: 0, ok: 0, needsimproving: 0})

    //----------------------------------------
    const options = {
        ...commonPieChartOptions,        
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: PieChartToolTipLabel_ToPercentage,
                    
                }
            },
        },
    }
    const data = {
        labels: labels,
        datasets: [{
            data: [result.good, result.ok, result.needsimproving],
            backgroundColor: getColors_good_ok_bad(),
            //borderColor: getBorderColors_good_ok_bad(),

            borderWidth: pieBorderWidth,
        }]
    }    
    return (
        <div className="groupOverview_PieChart">
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <Pie options={options} data={data}></Pie>
        </div>
    )
}
const getDateForTimeline = (date) => {
    const year = date.substring(0,4);
    const month = date.substring(5, 7)
    const day = date.substring(8, 10)
    return day + "-" + month + "-" + year;
}
const TimelineChartContainer = ({groups}) => {
    const trans = getTranslationTable();
    const pointSize = 10;
    const height = `${((groups? groups.length : 0) + 2)* pointSize *8}px`
    const chartTitle = translateWord(trans, "Ohjauskerrat");

    const sortOccasionByDate = (a, b) => {
        if(a.date < b.date)
            return -1;
        if(a.date > b.date)
            return 1;
        return 0;
    }
    const datasets = groups.reduce((res, it, idx) => {
        res.push({
            label: it.group.user.name,
            data: it.occasions.sort(sortOccasionByDate).map((occ => ({y: idx, x: getDateForTimeline(occ.date)}))),
            fill: false,
            radius: pointSize,
            hoverRadius: pointSize * 1.5,
            borderWidth: barBorderWidth,
            hoverBorderWidth: barBorderWidth * 1.5,
            borderColor: hsl_to_rgb((360 / groups.length) * idx, 0.5, 0.25),
            backgroundColor: hsl_to_rgb((360 / groups.length) * idx, 0.5, 0.7),
            pointStyle: function(it){
                try{
                    const occasion = groups[it.datasetIndex].occasions[it.index];
                    if(occasion?.isCardCustom){
                        return "triangle";
                    }
                    else if(occasion?.isCardModified){
                        return "rectRot";
                    }
                    return "circle";
                }catch(error){
                    console.log(error);
                    return "circle";
                }
            },
        })
        return res;
    }, []);
    //----------------------------------------
    const options = {
        ...commonBarChartOptions,
        plugins: {
            tooltip: {
                enabled: true,
                usePointStyle: true,
                callbacks:{
                    label: function(it){
                        try{
                            const occasion = groups[it.datasetIndex].occasions[it.dataIndex];
                            return occasion?.cardName ?  occasion.cardName : it.label;
                        }catch(error){
                            return it.label;
                        }
                    }
                }
            },
            legend: {
                labels: {
                    padding: 10,
                },
                display: true,
            },
        },
        scales: {
            y: {
                suggestedMin: 0,
                suggestedMax: groups.length,
                ticks: {
                    stepSize: 1,
                    callback: function(value, index, ticks) {
                        return groups[value]?.group?.user?.name
                    }
                }
            },
            x: {
                type: "time",
                adapters: {
                    date: {
                        locale: getUserLocale(),
                    }
                },
                time: {                    
                    parser: "dd-MM-yyyy",
                    tooltipFormat: "dd MMMM yyyy",

                    unit: "week",
                    displayFormats: {
                        week: "dd MMM yyyy",
                    }
                }        
            }
        },      
        layout:{
            padding: {
                bottom: 120,
            },
        },  
    }
    
    const popover = (
        <Popover id="popover-basic">
            <Popover.Content>
                
                <BsCircleFill/>
                {translateWord(trans, "aikajanaInfo_alkuperainen")}
                <br/>
                <BsFillDiamondFill/>
                {translateWord(trans, "aikajanaInfo_muokattu")}
                <br/>
                <BsFillTriangleFill/>
                {translateWord(trans, "aikajanaInfo_oma")}
            </Popover.Content>
        </Popover>
    );
    return (
        
        <div className="groupOverview_TimelineChartContainer " style={{height: `${height}`}}>
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <OverlayTrigger trigger="hover" placement="top" overlay={popover} rootClose>
                <Button className="btn-circle" style={{ marginLeft: 10 }} variant="info">< IoMdInformationCircleOutline /></Button>
            </OverlayTrigger>
            
            <Line options={options} data={{datasets: datasets}} />
            
        </div>
        
    )
}
const OccasionHoursBarChart = ({groups}) => {
    const trans = getTranslationTable();
    const barThickness = 20;
    const height = `${(groups?.length + 2) * barThickness * 5}px`

    const colors = getColors_total_avg();
    const colors_min_max = getColors_min_max();
    
    const borderColors = getBorderColors_total_avg();
    const borderColors_min_max = getBorderColors_min_max();

    
    const chartTitle = translateWord(trans, "Kertyma");
    const labels = wordArrTranslate(trans, ["min", "max", "avg", "total"]);

    //----------------------------------------
    const options = {
        ...commonBarChartOptions,
   
        indexAxis: "y",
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
    }
    
    const data =  {
        labels: groups.map(it => it.group.user.name),
        datasets: [
            {
                label: labels[0],
                data: groups.map(it => it.kesto_min / 60),
                backgroundColor: colors_min_max[0],
                borderColor: borderColors_min_max[0],
                barThickness: barThickness,
            },
            {
                label: labels[1],
                data: groups.map(it => it.kesto_max / 60),
                backgroundColor: colors_min_max[1],
                borderColor: borderColors_min_max[1],
                barThickness: barThickness,
            },
            {
                label: labels[2],
                data: groups.map(it => it.occasions.length ? it.kesto_yht / it.occasions.length / 60 : 0),
                backgroundColor: colors[1], 
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: labels[3],
                data: groups.map(it => it.kesto_yht / 60),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            }
        ]
    }
    return(
        <div className="groupOverview_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    )
}
const ParticipationBarChart = ({groups}) => {
    const trans = getTranslationTable();
    const barThickness = 20;
    const height = `${(groups?.length + 2) * barThickness * 5}px`;
    
    const colors = getColors_total_avg();
    const colors_min_max = getColors_min_max();

    const borderColors = getBorderColors_total_avg();
    const borderColors_min_max = getBorderColors_min_max();

        
    const chartTitle = translateWord(trans, "OpiskelijoidenOsallistuminen");
    const labels = wordArrTranslate(trans, ["min", "max", "avg", "total"]);

    //----------------------------------------
    const options = {
        ...commonBarChartOptions,
        indexAxis: "y",
    };
    const data =  {
        labels: groups.map(it => it.group.user.name),
        datasets: [
            {
                label: labels[0],
                data: groups.map(it => it.paikalla_min),
                backgroundColor: colors_min_max[0],
                borderColor: borderColors_min_max[0],
                barThickness: barThickness,
            },
            {
                label: labels[1],
                data: groups.map(it => it.paikalla_max),
                backgroundColor: colors_min_max[1],
                borderColor: borderColors_min_max[1],
                barThickness: barThickness,
            },
            {
                label: labels[2],
                data: groups.map(it => it.ohjauskerrat_lkm ? it.paikalla_lkm / it.ohjauskerrat_lkm : 0),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: labels[3],
                data: groups.map(it => it.oppilaat_lkm),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
        ]
    };
    return(
        <div className="groupOverview_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="groupOverview_ChartHeader">{chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    )
}
const FeedbackBarChart = ({groups}) => {
    const trans = getTranslationTable();
    const barThickness = 20;
    const height = `${(groups?.length + 2) * barThickness * 4}px`;
    const labels = wordArrTranslate(trans, ["hyva_palaute", "ok_palaute", "huono_palaute"]);
    const chartTitle = translateWord(trans, "PalauteJakauma");
    const colors = getColors_good_ok_bad();
    const borderColors = getBorderColors_good_ok_bad();

    //----------------------------------------
    const options = {
        ...commonBarChartOptions,
        indexAxis: "y",
        scales: {
            y: {
                stacked: true,
            },
            x: {
                stacked: true,
            }
        },
        plugins: {
            tooltip: {
                enabled: true,
                callbacks:{
                    label: function(it){
                        try{
                            const palaute = groups[it.dataIndex].palaute;
                            const totalCount = palaute.good + palaute.ok + palaute.needsimproving;
                            const accessors = ["good", "ok", "needsimproving"];
                            return `${it.dataset.label}: ${it.formattedValue}% (${palaute[accessors[it.datasetIndex]]} / ${totalCount})`;
                        }catch(error){
                            console.log(error);
                            return "???";
                        }
                    }
                }
            },
        }
    }
    const convertFeedbackToPercentage = (count, palaute) => {
        return (count / (palaute.good + palaute.ok + palaute.needsimproving) * 100).toFixed(0);
    }
    const data =  {
        labels: groups.map(it => it.group.user.name),
        datasets: [
            {
                label: labels[0],
                data: groups.map(it => convertFeedbackToPercentage(it.palaute.good, it.palaute)),
                backgroundColor: colors[0],
                borderColor: borderColors[0],
                barThickness: barThickness,
            },
            {
                label: labels[1],
                data: groups.map(it => convertFeedbackToPercentage(it.palaute.ok, it.palaute)),
                backgroundColor: colors[1],
                borderColor: borderColors[1],
                barThickness: barThickness,
            },
            {
                label: labels[2],
                data: groups.map(it => convertFeedbackToPercentage(it.palaute.needsimproving, it.palaute)),
                backgroundColor: colors[2],
                borderColor: borderColors[2],
                barThickness: barThickness,
            },
        ]
    }
    return(
        <div className="groupOverview_BarChartContainer" style={{height: `${height}`}}>
            <h3 className="groupOverview_ChartHeader"> {chartTitle}</h3>
            <Bar options={options} data={data}/>
        </div>
    )
}
//----------------------------------------
//components
const FeedbackOverview = ({groups, windowWidth, isActiveYear}) => {
    const trans = getTranslationTable();
    const [selectedGroups, setSelectedGroups] = useState([])
    const [filteredGroups, setFilteredGroups] = useState(groups.filter(group => group.palaute.feedbacktexts_perOccasion.length));
    

    
    useEffect(() => {
        setSelectedGroups(groups.filter(group => group.palaute.feedbacktexts_perOccasion.length));
        setFilteredGroups(groups.filter(group => group.palaute.feedbacktexts_perOccasion.length));

    }, [groups])

    const handleGroupSelection = (it, idx) => {
        setSelectedGroups([filteredGroups[idx]]);
    }
    return(
        <div className="groupOverview_FeedbackContainer">
            <Button onClick={it => setSelectedGroups(groups)}>{translateWord(trans, "Kaikkipalautteet")}</Button>
            <TabSelection tabs={filteredGroups.map(group => group.group.user.name)}
                          setTabCallback={handleGroupSelection}
                          selectedTab={selectedGroups.length > 1 ? "" : selectedGroups?.[0]?.group.user.name}
                          windowWidth={windowWidth}/>
            <h3 className="groupOverview_HeaderText_LARGE">{translateWord(trans, "Palaute")}</h3> 
            {
                selectedGroups?.reduce((texts, group) => [...texts, ...group.palaute.feedbacktexts_perOccasion],[]).map(perOccasion =>
                    perOccasion.feedbacktexts.map(it =>
                        {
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
                                
                        }
                    )
                )
            }
        </div>
    )
}

const GroupOverviewStatsView = () => {
    const trans = getTranslationTable();
    const windowWidth = UseWindowWidth();

    const dispatch = useDispatch();
    const globalArchive = useSelector(state => state.archives)
    
    
    const [selectedYear, setSelectedYear] = useState(getCurrentActiveYearForStatistics())
    const [selectedScience, setSelectedScience] = useState("");
    const [selectedSpecial, setSelectedSpecial] = useState("");
    const [allGroups, setAllGroups] = useState()
    
    //const [groups, setGroups] = useReducer((state, action) => { return allGroups?.[selectedScience]?.filter((it) => it.role === "pro" || it.role === "kummi")}, undefined);
    const [isLoading, setIsLoading] = useState(false)
    const [groups, setGroups] = useState([])
    
    //Archive loading
    useEffect(() => {
        if(!selectedYear)
            return
        
        setIsLoading(true)
                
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
            //setGroups();
            setSelectedScience(Object.keys(result.groups)[0]);
            setAllGroups(result.groups);

            setIsLoading(false);
        };
        
        loadArchiveData(selectedYear);
    }, [dispatch, globalArchive, allGroups, selectedYear]);

    useEffect(() => {
        //setGroups(allGroups?.[selectedScience]?.filter((it) => it.role === "pro" || it.role === "kummi"));
        setGroups(allGroups?.[selectedScience]?.filter((it) => ((it.intScience === selectedSpecial && (it.role === "kummi" || it.role === "pro")))));
        
    }, [allGroups, selectedScience, selectedSpecial])

    const resetSelection = () => {
        setSelectedSpecial("");
    }

        const intTabs = allGroups?.["International students"]
  ? [
      ...new Set(
        allGroups["International students"]
          .flat() 
          .map(obj => obj.intScience)
          .filter(Boolean)
      ),
    ]
  : [];
    
    //Year selection
    const handleYearSelection = (year) => {
        if(selectedYear === year)
            return        
        setSelectedYear(year)
        setGroups(undefined)
        resetSelection();
    };

    const handleScienceChange = (tab) => {
        if(tab === selectedScience)
            return;
        if (tab !== "International students") {
            setSelectedSpecial("")
        }
        else if (tab === "International students") {
            setSelectedSpecial(intTabs?.[0] || "")
        }
        setSelectedScience(tab);
        return;
    };

    const handleSubGroupChange = (special) => {
        if(special === selectedSpecial)
            return;
        if (selectedScience === "International students") {
            setSelectedSpecial(special);
        }        
    };

    
    return (
        <div className="groupOverview_Full">
        <div className="groupOverview_MainContainer">
            <DropDownYearMenu
                buttonTitle={selectedYear}
                setYearCallback={handleYearSelection}
                minYear={getMinYearForStatistics()}
                maxYear={getMaxYearForStatistics()}>
            </DropDownYearMenu>
            {<InlineLoading isLoading={isLoading} title={"Loading archive..."}/>}

            {groups &&
             <TabSelection
                 tabs={Object.keys(allGroups ? allGroups : {})}
                 windowWidth={windowWidth}
                 setTabCallback={handleScienceChange}
                 selectedTab={selectedScience}
             />
            }

            {groups && selectedScience==="International students" ? 
             <div className="groupOverview_HeaderContainer">
                 <h2 className={getAdjustedContainerSize("groupOverview_HeaderText", windowWidth)}>{translateWord(trans, selectedScience)}</h2>
                 { <TabSelection
                       tabs={intTabs}
                       windowWidth={windowWidth}
                       setTabCallback={handleSubGroupChange}
                       selectedTab={selectedSpecial}
                   />
                 }
                 <h2 className={getAdjustedContainerSize("groupOverview_HeaderText", windowWidth)}>{selectedSpecial}</h2>
             </div>
            : null}
            
            {groups && <TimelineChartContainer groups={groups} windowWidth={windowWidth}/>}
            
            {groups &&
             <div className={"groupOverview_ChartContainer " + getAdjustedContainerSize("groupOverview_ChartContainer", windowWidth)}>
                 <FeedbackInfoPieChart groups={groups}/>
                 <CardInfoPieChart groups={groups}/>
                 <ParticipationInfoPieChart groups={groups}/>
             </div>
            }
            
            {groups && <OccasionHoursBarChart groups={groups}/>}
            {groups && <ParticipationBarChart groups={groups}/>}
            {groups && <FeedbackBarChart groups={groups}/>}
            {groups && <FeedbackOverview groups={groups} windowWidth={windowWidth} isActiveYear={selectedYear === getCurrentActiveYearForStatistics()}/>}
            
            
            
        </div>
        </div>

    )
}

export default GroupOverviewStatsView
