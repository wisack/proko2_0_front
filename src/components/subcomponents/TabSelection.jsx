import React from "react"
import {Button} from 'react-bootstrap'

import {getAdjustedContainerSize, getTranslationTable, translateWord} from "../../utils/functions.js"

import "./Components.css"

const GetTabButtonTextStyle = (text) => {
    if(text.length >= 30){
        return "tabButtonText_small";
    }

    return "tabButtonText_normal";
}
const TabSelection = ({tabs, setTabCallback, windowWidth, selectedTab}) => {
    const trans = getTranslationTable();
    
    return (<div className={"tabContainer " + getAdjustedContainerSize("tabContainer", windowWidth)}>

                {tabs?.map((it, idx) => {
                    const tabText = translateWord(trans, it);
                    
                    return(<Button className="tabButton"
                                   onClick={e => {if(setTabCallback) setTabCallback(it, idx)}}
                                   disabled={selectedTab === it}
                                   key={idx}>
                               <p className={GetTabButtonTextStyle(tabText)}>
                                   {tabText}
                               </p>
                           </Button>)})}

                
            </div>)
    
}

export default TabSelection
