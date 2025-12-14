import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import type { Category } from "../types/Category";

const useCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const API_URL = 'https://api.escuelajs.co/api/v1/categories';

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await axios.get<Category[]>(API_URL);
            setCategories(response.data);
        } catch (err) {
            errorAlert('No se pudo cargar las categorías. Por favor, intente de nuevo más tarde.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const errorAlert = (mensaje: string) => {
        Swal.fire({
            title: mensaje,
            icon: 'error'
        });
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return {
        categories,
        loading,
    };
}

export default useCategories;