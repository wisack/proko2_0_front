import { getAnnouncements, sendAnnouncement, removeAnnouncement } from '../services/message';
import { sortByDate } from '../utils/functions';
const announcementLimit = 15
const messageReducer = (state = [], action) => {
    switch (action.type) {
        case 'STARTMESSAGES':
            const lista = action.data.announcements
            if (lista) {
                state = sortByDate(lista, announcementLimit)
            }
            return state
        case 'SENDMESSAGE':
            const sentmessage = action.data.message
            if (sentmessage) {
                state = sortByDate(state.concat(sentmessage), announcementLimit)
            }
            return state
        case 'REMOVEMESSAGE':
            const message = action.data.message
            if (message) {
                state = state.filter(m => m.id !== message.id)
            }
            return state
        default:
            return state
    }
}
export const getAnnouncementsRedux = () => {
    return async (dispatch) => {
        const announcements = await getAnnouncements()
        dispatch({
            type: 'STARTMESSAGES',
            data: {
                announcements
            }
        })
    }
}
export const sendAnnouncementRedux = (body) => {
    return async (dispatch) => {
        try {
            const message = await sendAnnouncement(body)
            dispatch({
                type: 'SENDMESSAGE',
                data: {
                    message
                }
            })

        } catch (error) {
            throw error
        }
    }
}
export const removeAnnouncementRedux = (body) => {
    return async (dispatch) => {
        try {
            const message = await removeAnnouncement(body)
            dispatch({
                type: 'REMOVEMESSAGE',
                data: {
                    message
                }
            })
        } catch (error) {
            throw error
        }
    }
}
export default messageReducer