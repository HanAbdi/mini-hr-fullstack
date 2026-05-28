const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

const JWT_SECRET = "RAHASIA_NEGARA_123";

app.post('/api/auth/register', async (req, res) => {
    try {
        const {name, email, password} = req.body;

        const existingAdmin = await prisma.admin.findUnique({where: {email}});
        if (existingAdmin) {
            return res.status(400).json({message: 'Email sudah terdaftar!'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await prisma.admin.create({
            data: {
                name,
                email,
                password: hashedPassword,
            }
        });

        res.status(201).json({message: 'Admin berhasil didaftarkan!', data: {id: newAdmin.id, email: newAdmin.email}});
    } catch (error) {
        res.status(error).json({message: 'Terjadi kesalahan server', error: error.messsage});
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const {email, password} = req.body;

        const admin = await prisma.admin.findUnique({where: {email}});
        if (!admin) {
            return res.status(401).json({message: 'Email atau Password salah!'});
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({message: 'Email atau Password salah!'});
        }

        const token = jwt.sign({id: admin.id, email: admin.email}, JWT_SECRET, {expiresIn: '1h'});

        res.status(200).json({message: 'Login berhasil!', token});
    } catch (error) {
        res.status(500).json({message: 'Terjadi kesalahan server', error: error.message});
    }
});


// Middleware untuk verifikasi token
const verifyToken = (req, res, next) => {
    const bearerHeader = req.headers['authorization'];
    if (!bearerHeader) {
        return res.status(401).json({message: 'Akses ditolak! Token tidak ditemukan!'});
    }
    try {
        const token = bearerHeader.split(' ')[1];
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified;
        next();
    } catch (error) {
        res.status(400).json({message: 'Token tidak valid atau kadaluwarsa!'});
    }
}

// Tambah data karyawan (POST)
app.post('/api/employees', verifyToken, async (req, res) => {
    try {
        const {name, position, department} = req.body;
        const newEmployee = await prisma.employee.create({
            data: {
                name,
                position,
                department,
            }
        });
        res.status(201).json({message: 'Karyawan berhasil ditambahkan!', data: newEmployee});
    } catch (error) {
        res.status(500).json({message: 'Gagal menambahkan karyawan', error: error.message});
    }
});

// Lihat semua karyawan (GET)
app.get('/api/employees', verifyToken, async (req, res) => {
    try {
        const employees = await prisma.employee.findMany();
        res.status(200).json({message: 'Berhasil mengambil data karyawan!', data: employees});
    } catch (error) {
        res.status(500).json({message: 'Gagal mengambil data', error: error.message});
    }
});

// Update data karyawan (PUT)
app.put('/api/employees/:id', verifyToken, async (req, res) => {
    try {
        const employeeId = parseInt(req.params.id);
        const {name, position, department, status} = req.body;
        const updatedEmployee = await prisma.employee.update({
            where: {id: employeeId},
            data: {
                name,
                position,
                department,
                status
            }
        });
        res.status(200).json({message: 'Data karyawan berhasil diperbarui!', data: updatedEmployee});
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({message: 'Karyawan tidak ditemukan!'});
        }
        res.status(500).json({message: 'Gagal memperbarui data karyawan', error: error.message});
    }
});

// Hapus data karyawan (DELETE)
app.delete('/api/employees/:id', verifyToken, async (req, res) => {
    try {
        const employeeId = parseInt(req.params.id);
        await prisma.employee.delete({where: {id: employeeId}});
        res.status(200).json({message: 'Data karyawan berhasil dihapus!'});
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({message: 'Karyawan tidak ditemukan!'});
        }
        res.status(500).json({message: 'Gagal menghapus data', error: error.message});
    }
});

app.listen(3000, () => {
    console.log('Server Backend berjalan di http://localhost:3000');
});