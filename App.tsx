import React, { useState, useEffect } from "react";

interface ImageType {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export default function App() {
  const [imagenes, setImagenes] = useState<Array<ImageType>>([]);

  const obtenerImagenes = async () => {
    try {
      const resultado = await fetch(
        "https://picsum.photos/v2/list?page=2&limit=25"
      ).then((res) => res.json());
      setImagenes(resultado);
    } catch (error) {
      console.log("Existe un error al obtener imágenes", error);
    }
  };

  useEffect(() => {
    obtenerImagenes();
  }, []);

  return (
    <div className="container">
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        Galería de Imágenes
      </h1>
      <div
        style={{
          marginTop: 20,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {imagenes.map((imagen) => (
          <div key={imagen.id}>
            <img
              src={`https://picsum.photos/id/${imagen.id}/300/200`}
              alt={`Foto por ${imagen.author}`}
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
            <p style={{ margin: "8px 0" }}>Autor: {imagen.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
