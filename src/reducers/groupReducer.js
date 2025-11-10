import { getGroup, update } from '../services/groups'
import { createOccasion, updateOccasion, removeOccasion } from '../services/occasion'

const groupReducer = (state = [{ students: [] }], action) => {
    switch (action.type) {
        case 'STARTGROUP':
            const group = action.data.group
            if (group) {
                state = group
            }
            return state
        case 'UPDATEGROUP':
            const updatedGrp = action.data.updatedgroup
            if (updatedGrp) {
                state = updatedGrp
            }
            return state
        case 'CREATECARD':
            const newCard = action.data.newcard
            if (newCard) {
                state.occasions.concat(newCard)
                state = {
                    ...state,
                    occasions: state.occasions.concat(newCard)
                }
            }
            return state

        case 'UPDATECARD':
            const updatedCard = action.data.updatedcard
            if (updatedCard) {
                state = {
                    ...state,
                    occasions: state.occasions?.map(o => o.id === updatedCard.id ? updatedCard : o)
                }
            }
            return state
        case 'REMOVECARD':
            const cardToRemove = action.data.cardtoremove
            if (cardToRemove) {
                state = {
                    ...state,
                    occasions: state.occasions.filter(o => o.id !== cardToRemove.id)
                }
            }
            return state
        default:
            return state
    }
}
export const removeCardRedux = (card) => {
    return async (dispatch) => {
        try {
            const cardtoremove = await removeOccasion(card)
            dispatch({
                type: 'REMOVECARD',
                data: {
                    cardtoremove
                }
            })
        } catch (error) {
            throw error
        }
    }
}
export const updateCardRedux = (card) => {
    return async (dispatch) => {
        try {
            const updatedcard = await updateOccasion(card)
            dispatch({
                type: 'UPDATECARD',
                data: {
                    updatedcard
                }
            })

        } catch (error) {
            throw error
        }
    }
}

export const createCardRedux = (card) => {
    return async (dispatch) => {
        try {
            const newcard = await createOccasion(card)
            dispatch({
                type: 'CREATECARD',
                data: {
                    newcard
                }
            })
        } catch (error) {
            console.log(error)
            throw error
        }
    }
}

export const getGroupRedux = () => {
    return async (dispatch) => {
        const group = await getGroup()
        dispatch({
            type: 'STARTGROUP',
            data: {
                group
            }
        })
    }
}
export const updateGroupRedux = (group) => {
    return async (dispatch) => {
        const updatedgroup = await update(group)
        dispatch({
            type: 'UPDATEGROUP',
            data: {
                updatedgroup
            }
        })
    }
}


export default groupReducer
