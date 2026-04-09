import React, { useState, useEffect } from 'react';

interface Coordinates {
  lat: number;
  lng: number;
}

const GoogleMapLive: React.FC = () => {
  const [coords, setCoords] = useState<Coordinates>({ lat: -6.3628, lng: 106.8626 });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos: GeolocationPosition) => {
          setCoords({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setLoading(false);
        },
        (err: GeolocationPositionError) => {
          console.error('Akses lokasi ditolak atau terjadi kesalahan:', err);
          setLoading(false);
        },
      );
    }
  }, []);

  const dynamicMapUrl = `https://maps.google.com/maps?q=${coords.lat},${coords.lng}&z=15&output=embed`;

  return (
    <div className="map-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-title">
              <h2>Lokasi BINTAR</h2>
              <p>Melacak lokasi perangkat BINTAR dari lokasi terkini:</p>
            </div>
            <div
              className="mapouter"
              style={{
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              }}
            >
              <div className="gmap_canvas">
                {loading ? (
                  <div
                    style={{
                      height: '500px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <p>Mendapatkan lokasi...</p>
                  </div>
                ) : (
                  <iframe
                    title="Google Maps Live HD"
                    width="100%"
                    height="500"
                    id="gmap_canvas"
                    src={dynamicMapUrl}
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    loading="lazy"
                  ></iframe>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleMapLive;
