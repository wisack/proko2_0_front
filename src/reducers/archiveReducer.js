const CalculateArchiveExtraData = (archive) => {
    //Calculate some extra values not directly present in the data
    const perScienceGroups = archive.groups;
    let extra = {
        perScience: [],
    };

    
    
    //per science
    Object.keys(perScienceGroups).forEach(science => {
        const groups = perScienceGroups[science];
        //per group
        
        extra.perScience[science] = groups.reduce((res, group) => {
            res.pro_lkm   += group.role === "pro" ? 1 : 0;
            res.fmpro_lkm += group.role === "fmpro" ? 1 : 0;
            res.kummi_lkm += group.role === "kummi" ? 1 : 0;
            return res;
        }, {
            pro_lkm: 0,
            fmpro_lkm: 0,
            kummi_lkm: 0,
        });

        
        extra = Object.values(extra.perScience).reduce((res, it) => {
            res.pro_lkm   += it.pro_lkm;
            res.fmpro_lkm += it.fmpro_lkm;
            res.kummi_lkm += it.kummi_lkm;
            return res;
        }, {
            pro_lkm: 0,
            fmpro_lkm: 0,
            kummi_lkm: 0,
            perScience: extra.perScience,
        });
        
        
    
    });
                  
    archive.extra = extra;
}

const archiveReducer = (state = {perYear: {}}, action) => {
    switch(action.type){
    case "UPDATE_ARCHIVE":
        if(!state.perYear[action.args.year])
            state.perYear[action.args.year] = {};

        CalculateArchiveExtraData(action.args.archive);      
        state.perYear[action.args.year].archive = action.args.archive;
        
        
        delete state.perYear[action.args.year].request;
        return state;
    case "UPDATE_ARCHIVE_REQUEST":
        if(!state.perYear[action.args.year])
            state.perYear[action.args.year] = {};
        
        state.perYear[action.args.year].request = action.args.request;
        return state;    
    default:
        return state
    }
}

export const updateArchive = (year, archive) => {
    return async (dispatch) => {
        dispatch({
            type: "UPDATE_ARCHIVE",
            args:{
                year: year,
                archive: archive,
            }
        })
    }
}

export const updateArchiveRequest = (year, request) => {
    return async (dispatch) => {
        dispatch({
            type: "UPDATE_ARCHIVE_REQUEST",
            args:{
                year: year,
                request: request,
            }
        })
    }
}

export const isArchiveLoaded = (archives, year) => {
    return archives.perYear[year]?.archive !== undefined;
}

export const isArchiveRequested = (archives, year) => {
    return archives.perYear[year]?.request !== undefined;
}

export const getLoadedArchive = (archives, year) => {
    return archives.perYear[year]?.archive;
}

export const getArchiveRequest = (archives, year) => {
    return archives.perYear[year]?.request;
}

export default archiveReducer;
