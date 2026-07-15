const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://ashil:Superman1275@ac-gawvbv0-shard-00-00.pzyiuyr.mongodb.net:27017,ac-gawvbv0-shard-00-01.pzyiuyr.mongodb.net:27017,ac-gawvbv0-shard-00-02.pzyiuyr.mongodb.net:27017/spaneldb?ssl=true&replicaSet=atlas-mzsy2b-shard-0&authSource=admin&appName=Cluster0').then(
    () => {
        console.log('Connected to MongoDB');
    }
).catch(
    (error) => {
        console.error('Error connecting to MongoDB:', error);
    }
)

// Customer Details

const CustomerDetails = mongoose.model('CustomerDetails', new mongoose.Schema(
    {
        bookingId: String,
        customerName: String,
        email: String,
        phoneNumber: String,
        alternatePhoneNumber: Number,
        address: String,
        city: String,
        state: String,
        pincode: Number,
        propertyType: String,
    }
));

app.post('/add-customer', async (req, res) => {
    await CustomerDetails.create(req.body);
    res.json({ 'status': 'success' });
})

app.post('/view-customers', async (req, res) => {
    const customers = await CustomerDetails.find();
    res.json(customers);
})

// Installation Details

const InstallationDetails = mongoose.model('InstallationDetails', new mongoose.Schema(
    {
        bookingId: String,
        roofArea: String,
        roofType: String,
        installationDate: String,
        panelCapacity: Number,
        noOfPanels: Number,
        installationType: String,
        estimatedCost: Number,
        batteryBackup: String,
        monthlyEnergyGeneration: Number
    }
));

app.post('/add-installation-details', async (req, res) => {
    await InstallationDetails.create(req.body);
    res.json({ 'status': 'success' });
})

app.post('/view-installation-details', async (req, res) => {
    const installations = await InstallationDetails.find();
    res.json(installations);
})

// Installation Team Details

const InstallationTeamDetails = mongoose.model('InstallationTeamDetails', new mongoose.Schema(
    {
        bookingId: String,
        technicianTeamId: String,
        technicianTeamName: String,
        teamLeaderName: String,
        teamContactNumber: Number,
        numberOfTechnicians: Number,
        assignedVehicleNumber: String,
        serviceZoneNumber: String,
        installationStatus: String,
        expectedCompletionDate: String
    }
));

app.post('/add-installation-team-details', async (req, res) => {
    await InstallationTeamDetails.create(req.body);
    res.json({ 'status': 'success' });
})

app.post('/view-installation-team-details', async (req, res) => {
    const installationTeams = await InstallationTeamDetails.find();
    res.json(installationTeams);
})


// Payment Details

const PaymentDetails = mongoose.model('PaymentDetails', new mongoose.Schema(
    {
        bookingId: String,
        paymentId: String,
        customerName: String,
        totalAmount: String,
        balanceAmount: Number,
        paymentMethod: Number,
        paymentStatus: String,
        paymentDate: String,
        TransactionRefNumber: String,
        expectedCompletionDate: String
    }
));

app.post('/add-payment-details', async (req, res) => {
    await PaymentDetails.create(req.body);
    res.json({ 'status': 'success' });
})

app.post('/view-payment-details', async (req, res) => {
    const payments = await PaymentDetails.find();
    res.json(payments);
})

// Listen

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})