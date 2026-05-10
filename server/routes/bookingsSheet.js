import express from 'express';

const router = express.Router();

router.get('/api/admin/sheet-bookings', async (req, res) => {
  try {
    let webAppUrl = process.env.GOOGLE_SHEET_WEB_APP_URL || 'https://script.google.com/macros/s/AKfycbzHTFsvmvIoo6UpD7Fw0tTY19p8hMp_SIhKmdTwH1TaKlgTQ4NAT88LK7omlc7lQ85j/exec';

    if (req.query.sheet) {
      webAppUrl += `?sheet=${encodeURIComponent(req.query.sheet)}`;
    }

    if (!webAppUrl || !webAppUrl.startsWith('http')) {
      // Return mock data matching their structure so the frontend works immediately
      return res.json({
        data: [
          {
            "Booking ID": "BK-1777536132594",
            "Name": "Shivansh",
            "Phone": "8449434741",
            "Email": "shivanshsharma3000@gmail.com",
            "Service": "Molar Tooth Filling",
            "Date": "Today",
            "Time": "3:00 PM",
            "Message": "We have received your booking request for a molar tooth filling for today at 3pm...",
            "Status": "Confirmed",
            "Created At": "30/4/2026, 1:32:12 pm"
          },
          {
            "Booking ID": "BK-1777536132595",
            "Name": "Jane Doe",
            "Phone": "9876543210",
            "Email": "jane@example.com",
            "Service": "Teeth Whitening",
            "Date": "Tomorrow",
            "Time": "10:00 AM",
            "Message": "Looking forward to my appointment.",
            "Status": "Pending",
            "Created At": "30/4/2026, 2:15:00 pm"
          }
        ],
        mock: true,
        message: "GOOGLE_SHEET_WEB_APP_URL is not set. Returning mock data."
      });
    }

    const response = await fetch(webAppUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch from Google Apps Script: ${response.statusText}`);
    }

    const data = await response.json();
    res.json({ data, mock: false });

  } catch (error) {
    console.error('Error fetching sheet bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings from Google Sheet' });
  }
});

router.post('/api/admin/sheet-bookings/status', async (req, res) => {
  try {
    const { bookingId, status } = req.body;
    const webAppUrl = process.env.GOOGLE_SHEET_WEB_APP_URL || 'https://script.google.com/macros/s/AKfycbzHTFsvmvIoo6UpD7Fw0tTY19p8hMp_SIhKmdTwH1TaKlgTQ4NAT88LK7omlc7lQ85j/exec';

    if (!webAppUrl) {
      return res.status(400).json({ error: 'No Google Sheet Web App URL configured' });
    }

    const response = await fetch(webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ bookingId, status }),
    });

    if (!response.ok) {
      throw new Error(`Failed to update Google Sheet: ${response.statusText}`);
    }

    const result = await response.json();
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }
    res.json({ success: true, result });
  } catch (error) {
    console.error('Error updating sheet booking status:', error);
    res.status(500).json({ error: 'Failed to update status in Google Sheet' });
  }
});

export default router;
