import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { Input } from '@heroui/react'
import { Textarea } from '@heroui/react'
import { Button } from '@heroui/react'
import { Card, CardBody } from '@heroui/react'
import { getFlightData, saveFlightData } from '@/utils'

const sections = [
    'Inbound Flight Details',
    'Outbound Flight Details',
    'Special Assistance',
    'Inbound Ground Services',
    'Outbound Ground Services',
    'Loadsheet Data/Fuel Figures',
    'Delays'
]

export default function FlightPage() {
    const router = useRouter()
    const { id } = router.query

    const [data, setData] = useState<Record<string, string>>({})
    const [openSection, setOpenSection] = useState<string | null>(null)

    const handleBlur = (key: string, value: string) => {
        if (typeof id !== 'string') return
        saveFlightData(id, key, value)
        setData((prev) => ({ ...prev, [key]: value }))
    }

    const handleLoad = () => {
        if (typeof id !== 'string') return
        const flightData = getFlightData(id)
        if (flightData && typeof flightData === 'object') {
            setData(flightData)
        }
    }

    useEffect(() => {
        handleLoad()
    }, [id])

    return (
        <main className="min-h-screen p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Flight Report: {id}</h1>

            <div className="grid gap-4 mb-8">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="aircraftType" className="block text-sm font-medium mb-1 text-white">
                            Aircraft Type
                        </label>
                        <Input
                            id="aircraftType"
                            value={data.aircraftType || ''}
                            onChange={(e) => setData({ ...data, aircraftType: e.target.value })}
                            onBlur={(e) => handleBlur('aircraftType', e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="registration" className="block text-sm font-medium mb-1 text-white">
                            Aircraft Registration
                        </label>
                        <Input
                            id="registration"
                            value={data.registration || ''}
                            onChange={(e) => setData({ ...data, registration: e.target.value })}
                            onBlur={(e) => handleBlur('registration', e.target.value)}
                        />
                    </div>
                </div>

                <h2 className="font-bold text-center">Stand No</h2>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="standIn" className="block text-sm font-medium mb-1 text-white">
                            In
                        </label>
                        <Input
                            id="standIn"
                            value={data.standIn || ''}
                            onChange={(e) => setData({ ...data, standIn: e.target.value })}
                            onBlur={(e) => handleBlur('standIn', e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="standOut" className="block text-sm font-medium mb-1 text-white">
                            Out
                        </label>
                        <Input
                            id="standOut"
                            value={data.standOut || ''}
                            onChange={(e) => setData({ ...data, standOut: e.target.value })}
                            onBlur={(e) => handleBlur('standOut', e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="gate" className="block text-sm font-medium mb-1 text-white">
                            Gate No
                        </label>
                        <Input
                            id="gate"
                            value={data.gate || ''}
                            onChange={(e) => setData({ ...data, gate: e.target.value })}
                            onBlur={(e) => handleBlur('gate', e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="crewArrival" className="block text-sm font-medium mb-1 text-white">
                            Crew Arrival Time
                        </label>
                        <Input
                            id="crewArrival"
                            value={data.crewArrival || ''}
                            onChange={(e) => setData({ ...data, crewArrival: e.target.value })}
                            onBlur={(e) => handleBlur('crewArrival', e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="crewClearance" className="block text-sm font-medium mb-1 text-white">
                            Crew Clearance Time
                        </label>
                        <Input
                            id="crewClearance"
                            value={data.crewClearance || ''}
                            onChange={(e) => setData({ ...data, crewClearance: e.target.value })}
                            onBlur={(e) => handleBlur('crewClearance', e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="notes" className="block text-sm font-medium mb-1 text-white">
                        Notes
                    </label>
                    <Textarea
                        id="notes"
                        placeholder="Add general notes..."
                        value={data.notes || ''}
                        onChange={(e) => setData({ ...data, notes: e.target.value })}
                        onBlur={(e) => handleBlur('notes', e.target.value)}
                        rows={4}
                        className="resize-none"
                    />
                </div>
            </div>

            <div className="grid gap-4">
                {sections.map((title) => (
                    <Card key={title}>
                        <CardBody className="p-4">
                            <Button
                                className="w-full justify-start font-semibold text-left"
                                variant="flat"
                                onClick={() => setOpenSection(openSection === title ? null : title)}
                            >
                                {title}
                            </Button>
                            {openSection === title && title === 'Inbound Flight Details' && (
                                <div className="mt-4 grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        {[
                                            { key: 'inboundFlightNo', label: 'Flight No' },
                                            { key: 'inboundOrigin', label: 'Origin' },
                                            { key: 'inboundSTA', label: 'STA' },
                                            { key: 'inboundATA', label: 'ATA' },
                                            { key: 'inboundTOB', label: 'TOB' },
                                            { key: 'inboundTotalBags', label: 'Total Bags' },
                                            { key: 'inboundTransitBags', label: 'Transit Bags' },
                                            { key: 'inboundTransitPAX', label: 'Transit PAX' },
                                            { key: 'inboundCrewBags', label: 'Crew Bags' }
                                        ].map((field) => (
                                            <div key={field.key}>
                                                <label htmlFor={field.key} className="block text-sm font-medium mb-1 text-white">
                                                    {field.label}
                                                </label>
                                                <Input
                                                    id={field.key}
                                                    value={data[field.key] || ''}
                                                    onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                                                    onBlur={(e) => handleBlur(field.key, e.target.value)}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-4">
                                        {[
                                            { key: 'inboundCargo', label: 'Cargo' },
                                            { key: 'inboundMail', label: 'Mail' },
                                            { key: 'inboundCoMail', label: 'Co-Mail' },
                                            { key: 'inboundBallast', label: 'Ballast' }
                                        ].map((field) => (
                                            <div key={field.key}>
                                                <label htmlFor={field.key} className="block text-sm font-medium mb-1 text-white">
                                                    {field.label}
                                                </label>
                                                <Input
                                                    id={field.key}
                                                    value={data[field.key] || ''}
                                                    onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                                                    onBlur={(e) => handleBlur(field.key, e.target.value)}
                                                />
                                            </div>
                                        ))}

                                        <div className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                id="inboundWeapon"
                                                checked={data.inboundWeapon === 'true'}
                                                onChange={(e) => {
                                                    const value = e.target.checked.toString()
                                                    setData({ ...data, inboundWeapon: value })
                                                    handleBlur('inboundWeapon', value)
                                                }}
                                            />
                                            <label htmlFor="inboundWeapon" className="text-white text-sm font-medium">
                                                Weapon
                                            </label>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                id="inboundDG"
                                                checked={data.inboundDG === 'true'}
                                                onChange={(e) => {
                                                    const value = e.target.checked.toString()
                                                    setData({ ...data, inboundDG: value })
                                                    handleBlur('inboundDG', value)
                                                }}
                                            />
                                            <label htmlFor="inboundDG" className="text-white text-sm font-medium">
                                                Dangerous Goods (DG)
                                            </label>
                                        </div>

                                        <div>
                                            <label htmlFor="inboundOther" className="block text-sm font-medium mb-1 text-white">
                                                Other
                                            </label>
                                            <Textarea
                                                id="inboundOther"
                                                value={data.inboundOther || ''}
                                                onChange={(e) => setData({ ...data, inboundOther: e.target.value })}
                                                onBlur={(e) => handleBlur('inboundOther', e.target.value)}
                                                rows={4}
                                                className="resize-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {openSection === title && title === 'Outbound Flight Details' && (
                                <div className="mt-4 grid gap-6">
                                    {/* Two Columns */}
                                    <div className="grid grid-cols-2 gap-6">
                                        {/* LEFT COLUMN */}
                                        <div className="space-y-4">
                                            {[
                                                { key: 'outboundFlightNo', label: 'Flight No' },
                                                { key: 'outboundDestination', label: 'Destination' },
                                                { key: 'outboundSTD', label: 'STD' },
                                                { key: 'outboundETD', label: 'ETD' },
                                                { key: 'outboundTargetDoors', label: 'Target Doors' },
                                                { key: 'outboundDoorsClosed', label: 'Doors Closed' },
                                                { key: 'outboundATD', label: 'ATD' },
                                                { key: 'outboundTOB', label: 'TOB' },
                                                { key: 'outboundDAAGateBags', label: 'DAA/Gate Bags' },
                                                { key: 'outboundTotalBags', label: 'Total Bags' }
                                            ].map((field) => (
                                                <div key={field.key}>
                                                    <label htmlFor={field.key} className="block text-sm font-medium mb-1 text-white">
                                                        {field.label}
                                                    </label>
                                                    <Input
                                                        id={field.key}
                                                        value={data[field.key] || ''}
                                                        onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                                                        onBlur={(e) => handleBlur(field.key, e.target.value)}
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        {/* RIGHT COLUMN */}
                                        <div className="space-y-4">
                                            {[
                                                { key: 'outboundCrewBags', label: 'Crew Bags' },
                                                { key: 'outboundEXP', label: 'EXP' },
                                                { key: 'outboundCargo', label: 'Cargo' },
                                                { key: 'outboundMail', label: 'Mail' },
                                                { key: 'outboundCoMail', label: 'Co-Mail' },
                                                { key: 'outboundBallast', label: 'Ballast' }
                                            ].map((field) => (
                                                <div key={field.key}>
                                                    <label htmlFor={field.key} className="block text-sm font-medium mb-1 text-white">
                                                        {field.label}
                                                    </label>
                                                    <Input
                                                        id={field.key}
                                                        value={data[field.key] || ''}
                                                        onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                                                        onBlur={(e) => handleBlur(field.key, e.target.value)}
                                                    />
                                                </div>
                                            ))}

                                            {/* CHECKBOXES */}
                                            {[
                                                { key: 'outboundWeapon', label: 'Weapon' },
                                                { key: 'outboundDG', label: 'DG' },
                                                { key: 'outboundNOTOC', label: 'NOTOC' },
                                                { key: 'outboundNOTOCSent', label: 'NOTOC Sent' }
                                            ].map((field) => (
                                                <div className="flex items-center space-x-2" key={field.key}>
                                                    <input
                                                        type="checkbox"
                                                        id={field.key}
                                                        checked={data[field.key] === 'true'}
                                                        onChange={(e) => {
                                                            const value = e.target.checked.toString()
                                                            setData({ ...data, [field.key]: value })
                                                            handleBlur(field.key, value)
                                                        }}
                                                    />
                                                    <label htmlFor={field.key} className="text-white text-sm font-medium">
                                                        {field.label}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* FULL WIDTH CTOT */}
                                    <div>
                                        <label htmlFor="outboundCTOT" className="block text-sm font-medium mb-1 text-white">
                                            CTOT
                                        </label>
                                        <Input
                                            id="outboundCTOT"
                                            value={data.outboundCTOT || ''}
                                            onChange={(e) => setData({ ...data, outboundCTOT: e.target.value })}
                                            onBlur={(e) => handleBlur('outboundCTOT', e.target.value)}
                                        />
                                    </div>
                                </div>
                            )}
                            {openSection === title && title === 'Special Assistance' && (
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {/* Inbound Side */}
                                    <div className="space-y-4">
                                        <h2 className={"text-center font-bold"}>Inbound</h2>
                                        <div>
                                            <label htmlFor="specialInboundText" className="block text-sm font-medium mb-1 text-white">
                                                Special Assistance
                                            </label>
                                            <Textarea
                                                id="specialInboundText"
                                                value={data.specialInboundText || ''}
                                                onChange={(e) => setData({ ...data, specialInboundText: e.target.value })}
                                                onBlur={(e) => handleBlur('specialInboundText', e.target.value)}
                                                rows={4}
                                                className="resize-none"
                                            />
                                        </div>
                                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="specialInboundStart" className="block text-sm font-medium mb-1 text-white">
                                                    Team Start
                                                </label>
                                                <Input
                                                    id="specialInboundStart"
                                                    value={data.specialInboundStart || ''}
                                                    onChange={(e) => setData({ ...data, specialInboundStart: e.target.value })}
                                                    onBlur={(e) => handleBlur('specialInboundStart', e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="specialInboundFinish" className="block text-sm font-medium mb-1 text-white">
                                                    Team Finish
                                                </label>
                                                <Input
                                                    id="specialInboundFinish"
                                                    value={data.specialInboundFinish || ''}
                                                    onChange={(e) => setData({ ...data, specialInboundFinish: e.target.value })}
                                                    onBlur={(e) => handleBlur('specialInboundFinish', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Outbound Side */}
                                    <div className="space-y-4">
                                        <h2 className={"text-center font-bold"}>Outbound</h2>
                                        <div>
                                            <label htmlFor="specialOutboundText" className="block text-sm font-medium mb-1 text-white">
                                                Special Assistance
                                            </label>
                                            <Textarea
                                                id="specialOutboundText"
                                                value={data.specialOutboundText || ''}
                                                onChange={(e) => setData({ ...data, specialOutboundText: e.target.value })}
                                                onBlur={(e) => handleBlur('specialOutboundText', e.target.value)}
                                                rows={4}
                                                className="resize-none"
                                            />
                                        </div>
                                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="specialOutboundStart" className="block text-sm font-medium mb-1 text-white">
                                                    Team Start
                                                </label>
                                                <Input
                                                    id="specialOutboundStart"
                                                    value={data.specialOutboundStart || ''}
                                                    onChange={(e) => setData({ ...data, specialOutboundStart: e.target.value })}
                                                    onBlur={(e) => handleBlur('specialOutboundStart', e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="specialOutboundFinish" className="block text-sm font-medium mb-1 text-white">
                                                    Team Finish
                                                </label>
                                                <Input
                                                    id="specialOutboundFinish"
                                                    value={data.specialOutboundFinish || ''}
                                                    onChange={(e) => setData({ ...data, specialOutboundFinish: e.target.value })}
                                                    onBlur={(e) => handleBlur('specialOutboundFinish', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {openSection === title && title === 'Inbound Ground Services' && (
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { key: 'passengerSteps', label: 'Passenger Steps' },
                                        { key: 'groundPower', label: 'Ground Power' },
                                        { key: 'disembarking', label: 'Disembarking' },
                                        { key: 'unloading', label: 'Unloading' },
                                        { key: 'bagTimes', label: 'First and Last Bag Times' },
                                        { key: 'cleaning', label: 'Cleaning' }
                                    ].map(({ key, label }) => (
                                        <div key={key} className="space-y-2">
                                            <label className="text-white text-sm font-semibold">{label}</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input
                                                    placeholder="Start"
                                                    value={data[`inbound_${key}_start`] || ''}
                                                    onChange={(e) =>
                                                        setData((prev) => ({ ...prev, [`inbound_${key}_start`]: e.target.value }))
                                                    }
                                                    onBlur={(e) => handleBlur(`inbound_${key}_start`, e.target.value)}
                                                />
                                                <Input
                                                    placeholder="Finish"
                                                    value={data[`inbound_${key}_finish`] || ''}
                                                    onChange={(e) =>
                                                        setData((prev) => ({ ...prev, [`inbound_${key}_finish`]: e.target.value }))
                                                    }
                                                    onBlur={(e) => handleBlur(`inbound_${key}_finish`, e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {openSection === title && title === 'Outbound Ground Services' && (
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { key: 'catering', label: 'Catering' },
                                        { key: 'fueling', label: 'Fueling' },
                                        { key: 'holdSearch', label: 'Hold Security Search' },
                                        { key: 'loading', label: 'Loading' },
                                        { key: 'boarding', label: 'Boarding' },
                                        { key: 'coaching', label: 'Coaching' },
                                        { key: 'waterService', label: 'Water Service' },
                                        { key: 'toiletService', label: 'Toilet Service' },
                                        { key: 'deicing', label: 'De-Icing' },
                                        { key: 'airstart', label: 'Air-Start' },
                                        { key: 'pushbackTractor', label: 'Pushback Tractor' }
                                    ].map(({ key, label }) => (
                                        <div key={key} className="space-y-2">
                                            <label className="text-white text-sm font-semibold">{label}</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input
                                                    placeholder="Start"
                                                    value={data[`outbound_${key}_start`] || ''}
                                                    onChange={(e) =>
                                                        setData((prev) => ({ ...prev, [`outbound_${key}_start`]: e.target.value }))
                                                    }
                                                    onBlur={(e) => handleBlur(`outbound_${key}_start`, e.target.value)}
                                                />
                                                <Input
                                                    placeholder="Finish"
                                                    value={data[`outbound_${key}_finish`] || ''}
                                                    onChange={(e) =>
                                                        setData((prev) => ({ ...prev, [`outbound_${key}_finish`]: e.target.value }))
                                                    }
                                                    onBlur={(e) => handleBlur(`outbound_${key}_finish`, e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {openSection === title && title === 'Loadsheet Data/Fuel Figures' && (<div>
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {/* Left Column */}
                                    <div className="space-y-4">
                                        {[
                                            { key: 'loadsheetRamp', label: 'Ramp' },
                                            { key: 'loadsheetTrip', label: 'Trip' },
                                            { key: 'loadsheetTaxi', label: 'Taxi' },
                                            { key: 'loadsheetCrew', label: 'Crew' },
                                            { key: 'loadsheetRTOW', label: 'RTOW' }
                                        ].map(({ key, label }) => (
                                            <div key={key}>
                                                <label htmlFor={key} className="block text-sm font-medium mb-1 text-white">
                                                    {label}
                                                </label>
                                                <Input
                                                    id={key}
                                                    value={data[key] || ''}
                                                    onChange={(e) => setData({ ...data, [key]: e.target.value })}
                                                    onBlur={(e) => handleBlur(key, e.target.value)}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Right Column */}
                                    <div className="space-y-4">
                                        {[
                                            { key: 'loadsheetDOW', label: 'DOW' },
                                            { key: 'loadsheetDOI', label: 'DOI' },
                                            { key: 'loadsheetTripTime', label: 'Trip Time' },
                                            { key: 'loadsheetPantry', label: 'Pantry' },
                                            { key: 'loadsheetEZPW', label: 'EZPW' }
                                        ].map(({ key, label }) => (
                                            <div key={key}>
                                                <label htmlFor={key} className="block text-sm font-medium mb-1 text-white">
                                                    {label}
                                                </label>
                                                <Input
                                                    id={key}
                                                    value={data[key] || ''}
                                                    onChange={(e) => setData({ ...data, [key]: e.target.value })}
                                                    onBlur={(e) => handleBlur(key, e.target.value)}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={"mt-2"}>
                                    {[
                                        { key: 'loadsheetCaptain', label: 'Captain Name' }
                                    ].map(({ key, label }) => (
                                        <div key={key}>
                                            <label htmlFor={key} className="block text-sm font-medium mb-1 text-white">
                                                {label}
                                            </label>
                                            <Input
                                                id={key}
                                                value={data[key] || ''}
                                                onChange={(e) => setData({ ...data, [key]: e.target.value })}
                                                onBlur={(e) => handleBlur(key, e.target.value)}
                                            />
                                        </div>
                                    ))}
                                </div>
                                </div>
                            )}

                            {openSection === title && title === 'Delays' && (
                                <div className="mt-4 space-y-4">
                                    {[1, 2, 3].map((n) => (
                                        <div key={n} className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
                                            <label className="font-medium text-white">
                                                {n}{n === 1 ? 'st' : n === 2 ? 'nd' : 'rd'}
                                            </label>
                                            <Input
                                                placeholder="Code"
                                                value={data[`delayCode${n}`] || ''}
                                                onChange={(e) => setData({ ...data, [`delayCode${n}`]: e.target.value })}
                                                onBlur={(e) => handleBlur(`delayCode${n}`, e.target.value)}
                                            />
                                            <Input
                                                placeholder="HHMM"
                                                value={data[`delayTime${n}`] || ''}
                                                onChange={(e) => setData({ ...data, [`delayTime${n}`]: e.target.value })}
                                                onBlur={(e) => handleBlur(`delayTime${n}`, e.target.value)}
                                            />
                                        </div>
                                    ))}

                                    <div className="grid grid-cols-2 gap-4 items-center pt-4 border-t border-white/20 mt-6">
                                        <label className="font-semibold text-white text-lg">Total Delay</label>
                                        <Input
                                            placeholder="HHMM"
                                            value={data.totalDelay || ''}
                                            onChange={(e) => setData({ ...data, totalDelay: e.target.value })}
                                            onBlur={(e) => handleBlur('totalDelay', e.target.value)}
                                        />
                                    </div>
                                </div>
                            )}

                        </CardBody>
                    </Card>
                ))}
            </div>
        </main>
    )
}