import { getExtras } from '../services/superPro'

//extra dataa dekaanikäyttäjälle tiedekunnan kaikista pienryhmäohjaajista
const otherGroupsReducer = (state = [], action) => {
    switch (action.type) {
        case 'extras':
            const lista = action.data.othergroups
            if (lista) {
                state = state.concat(lista)
            }
            return state
        default:
            return state
    }
}
export const getOtherGroups = () => {
    return async (dispatch) => {
        const othergroups = await getExtras()
        dispatch({
            type: 'extras',
            data: {
                othergroups
            }
        })
    }
}
export default otherGroupsReducer