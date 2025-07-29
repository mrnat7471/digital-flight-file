import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Button, TableColumn, Input, Table, TableBody, TableCell, TableHeader, TableRow, Card, CardBody } from '@heroui/react'

import { createFlight, listFlights, deleteFlight } from '@/utils'

export default function Home() {
    const [flights, setFlights] = useState<string[]>([])
    const [newFlightId, setNewFlightId] = useState('')
    const router = useRouter()

    const refreshFlights = () => {
        setFlights(listFlights())
    }

    const handleCreate = () => {
        const id = newFlightId.trim().toUpperCase()
        if (!id || flights.includes(id)) return
        createFlight(id)
        setNewFlightId('')
        refreshFlights()
    }

    const handleDelete = (id: string) => {
        deleteFlight(id)
        refreshFlights()
    }

    const handleView = (id: string) => {
        router.push(`/flight/${id}`)
    }

    useEffect(() => {
        refreshFlights()
    }, [])

    return (
        <main className="min-h-screen p-4">
            <h1 className="text-3xl font-bold text-center mb-6">Flight Report Dashboard</h1>

            <Card className="max-w-xl mx-auto mb-6">
                <CardBody className="p-4 flex flex-col sm:flex-row gap-2">
                    <Input
                        placeholder="Enter Outbound Flight No"
                        value={newFlightId}
                        onChange={(e) => setNewFlightId(e.target.value)}
                        className="text-lg"
                    />
                    <Button onPress={handleCreate} className="text-lg">
                        Create Flight
                    </Button>
                </CardBody>
            </Card>

            <Card className="max-w-3xl mx-auto">
                <CardBody className="p-4">
                    <Table>
                        <TableHeader>
                            <TableColumn className="w-12">#</TableColumn>
                            <TableColumn>Flight ID</TableColumn>
                            <TableColumn className="text-right">Actions</TableColumn>
                        </TableHeader>
                        <TableBody>
                            {flights.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center text-gray-500 py-4">
                                        No flights found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                flights.map((id, index) => (
                                    <TableRow key={id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{id}</TableCell>
                                        <TableCell className="flex justify-end gap-2">
                                            <Button variant="flat" size="sm" onClick={() => handleView(id)}>
                                                View
                                            </Button>
                                            <Button variant="flat" size="sm" onClick={() => handleDelete(id)}>
                                                Delete
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardBody>
            </Card>
        </main>
    )
}