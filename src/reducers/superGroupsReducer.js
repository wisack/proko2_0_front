import { getGroups } from '../services/superPro'

const superGroupsReducer = (state = [], action) => {
    switch (action.type) {
        case 'start':
            const lista = action.data.supergroups
            if (lista) {
                state = state.concat(lista)
            }
            return state
        default:
            return state
    }
}
export const getSuperGroups = () => {
    return async (dispatch) => {
        const supergroups = await getGroups()
        dispatch({
            type: 'start',
            data: {
                supergroups
            }
        })
    }
}
export default superGroupsReducer