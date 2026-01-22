"use client"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle, AlertCircle, XCircle } from "lucide-react"

interface ValidationModalProps {
    isOpen: boolean
    isValidating: boolean
    result: {
        type: "success" | "insufficient" | "unavailable" | null
        available?: number
        title: string,
        message: string,
        secondMessage?: string
    }
    quantity: number
    onClose: () => void
    onCancel?: () => void
    onAdjustQuantity: (quantity: number) => void
    onProceedToPurchase: () => void
}

export default function ValidationModal({
    isOpen,
    isValidating,
    result,
    quantity,
    onClose,
    onCancel,
    onAdjustQuantity,
    onProceedToPurchase,
}: ValidationModalProps) {

    const handleClose = () => {
        if ((result.type === "success" || result.type === "insufficient") && onCancel) {
            onCancel()
        }
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogTitle className="sr-only">
                    {isValidating
                        ? "Verificando disponibilidad"
                        : result.type === "success"
                            ? "Disponibilidad confirmada"
                            : result.type === "insufficient"
                                ? "Disponibilidad limitada"
                                : result.type === "unavailable"
                                    ? "Sin números disponibles"
                                    : "Resultado de validación"}
                </DialogTitle>
                <div className="flex flex-col items-center justify-center py-6">
                    {isValidating && (
                        <>
                            <div className="relative mb-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                                    <Loader2 className="h-10 w-10 text-white animate-spin" />
                                </div>
                                <div className="absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 animate-ping opacity-20"></div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Verificando disponibilidad</h3>
                            <p className="text-gray-600 text-center">Estamos comprobando disponibilidad de números...</p>
                        </>
                    )}

                    {!isValidating && result.type === "success" && (
                        <>
                            <div className="relative mb-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                                    <CheckCircle className="h-10 w-10 text-white" />
                                </div>
                                <div className="absolute inset-0 w-20 h-20 rounded-full bg-green-400 animate-ping opacity-20"></div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{result.title}</h3>
                            <p className="text-gray-600 text-center mb-6">{result.message}</p>
                            <div className="flex gap-3 w-full">
                                <Button variant="outline" className="flex-1 bg-transparent" onClick={handleClose}>
                                    Cancelar
                                </Button>
                                <Button
                                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                    onClick={onProceedToPurchase}
                                >
                                    Proceder a la compra
                                </Button>
                            </div>
                        </>
                    )}

                    {!isValidating && result.type === "insufficient" && (
                        <>
                            <div className="relative mb-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center">
                                    <AlertCircle className="h-10 w-10 text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{result.title}</h3>
                            <p className="text-gray-600 text-center mb-4">{result.message}</p>
                            <p className="text-sm text-gray-500 text-center mb-6">
                                Solicitaste: <span className="font-semibold text-purple-600">{quantity} número{quantity !== 1 ? "s" : ""}</span>
                                <br />
                                Disponibles: <span className="font-semibold text-green-600">{result.available} número{result.available !== 1 ? "s" : ""}</span>
                            </p>
                            <div className="flex gap-3 w-full">
                                <Button variant="outline" className="flex-1 bg-transparent" onClick={handleClose}>
                                    Cancelar
                                </Button>
                                <Button
                                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                    onClick={() => {
                                        if (result.available) {
                                            onAdjustQuantity(result.available)
                                        }
                                    }}
                                >
                                    Comprar {result.available}
                                </Button>
                            </div>
                        </>
                    )}

                    {!isValidating && result.type === "unavailable" && (
                        <>
                            <div className="relative mb-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-red-600 to-red-800 flex items-center justify-center">
                                    <XCircle className="h-10 w-10 text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{result.title}</h3>
                            <p className="text-gray-600 text-center mb-6">{result.message}</p>
                            {result.secondMessage && (
                                <p className="text-sm text-gray-500 font-medium text-center mb-6">
                                    {result.secondMessage}
                                </p>
                            )}
                            <div className="flex gap-3 w-full">
                                <Button
                                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                    onClick={onClose}
                                >
                                    Entendido
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}