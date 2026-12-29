import React from 'react';

export default function AddStationModal({
  isOpen,
  station,
  onChange,
  onClose,
  onSubmit
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="sc-card rounded-2xl p-6 max-w-md w-full space-y-4">
        <h3 className="text-sm font-bold sc-text">Add Police Station</h3>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-xs sc-muted">Station Name</label>
            <input
              type="text"
              required
              value={station.name}
              onChange={(e) => onChange({ ...station, name: e.target.value })}
              className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs sc-muted">City</label>
              <input
                type="text"
                required
                value={station.city}
                onChange={(e) => onChange({ ...station, city: e.target.value })}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="text-xs sc-muted">Phone</label>
              <input
                type="text"
                required
                value={station.phone}
                onChange={(e) => onChange({ ...station, phone: e.target.value })}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs sc-muted">Latitude</label>
              <input
                type="number"
                step="any"
                required
                value={station.latitude}
                onChange={(e) => onChange({ ...station, latitude: parseFloat(e.target.value) })}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="text-xs sc-muted">Longitude</label>
              <input
                type="number"
                step="any"
                required
                value={station.longitude}
                onChange={(e) => onChange({ ...station, longitude: parseFloat(e.target.value) })}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
          </div>
          <div>
            <label className="text-xs sc-muted">Address</label>
            <input
              type="text"
              required
              value={station.address}
              onChange={(e) => onChange({ ...station, address: e.target.value })}
              className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 sc-btn-soft text-xs rounded-xl font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 sc-marple-btn text-xs rounded-xl font-semibold"
            >
              Save Station
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
