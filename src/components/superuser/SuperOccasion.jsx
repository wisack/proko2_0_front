import { useEffect, useState } from 'react'
import { registerLocale } from 'react-datepicker'
import fi from 'date-fns/locale/fi'
import Loading from '../subcomponents/Loading'
import { connect } from 'react-redux'
import Occasion from '../subcomponents/Occasion'
import { findOne } from '../../services/groups'

registerLocale('fi', fi)


const SuperOccasion = ({ id, trans, user, supergroups, othergroups, textFieldSizes }) => {
    const occasionId = id.params.id
    const [loading, setLoading] = useState(true)
    const [occasion, setOccasion] = useState(null)
    const [group, setGroup] = useState(null)

    useEffect(() => {
        const findOccasion = async () => {
            const foundGroup = await findOne(id.params.id)
            if (foundGroup) {
                const foundOccasion = foundGroup.occasions.find(o => o.id === id.params.id)
                setGroup(foundGroup)
                setOccasion(foundOccasion)
            }
            setLoading(false)
        }

        if (supergroups) {
            if (user.role === 'admin') {
                findOccasion()
            } else {
                const combinedGroups = supergroups.concat(othergroups)
                for (let index = 0; index < combinedGroups.length; index++) {
                    const element = combinedGroups[index].occasions.find(o => o.id === occasionId)
                    if (element) {
                        setOccasion(element)
                        setLoading(false)
                        setGroup(combinedGroups[index])
                        break
                    }
                }
            }
        }
    }, [id.params.id, occasionId, supergroups, user.role, othergroups])

    return (
        <div>
            {loading ? <Loading loading={loading} /> : <Occasion occasion={occasion} trans={trans} watch={true} group={group} textFieldSizes={textFieldSizes} user={user} />}
        </div>
    )
}
const mapDispatchToProps = {

}
const mapStateToProps = (state) => {
    return {
        supergroups: state.supergroups,
        othergroups: state.othergroups,
    }
}
const connectedSuperOccasion = connect(mapStateToProps, mapDispatchToProps)(SuperOccasion)
export default connectedSuperOccasion