const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Generate an internship certificate PDF
 * @param {Object} internData - Intern information
 * @param {String} outputPath - Where to save the PDF
 */
const generateCertificate = (internData, outputPath) => {
    return new Promise((resolve, reject) => {
        try {
            // Create a new PDF document
            const doc = new PDFDocument({
                size: 'A4',
                layout: 'landscape',
                margins: {
                    top: 50,
                    bottom: 50,
                    left: 50,
                    right: 50
                }
            });

            // Pipe the PDF to a file
            const stream = fs.createWriteStream(outputPath);
            doc.pipe(stream);

            // Certificate border
            doc.rect(30, 30, doc.page.width - 60, doc.page.height - 60)
                .lineWidth(3)
                .stroke('#2563eb');

            doc.rect(40, 40, doc.page.width - 80, doc.page.height - 80)
                .lineWidth(1)
                .stroke('#2563eb');

            // Company logo/header
            doc.fontSize(32)
                .fillColor('#1e40af')
                .font('Helvetica-Bold')
                .text('NISH E SERVICE', 0, 80, { align: 'center' });

            doc.fontSize(12)
                .fillColor('#6b7280')
                .font('Helvetica')
                .text('Intern Management System', 0, 120, { align: 'center' });

            // Certificate title
            doc.fontSize(28)
                .fillColor('#111827')
                .font('Helvetica-Bold')
                .text('CERTIFICATE OF INTERNSHIP', 0, 180, { align: 'center' });

            // Horizontal line
            doc.moveTo(200, 220)
                .lineTo(doc.page.width - 200, 220)
                .lineWidth(2)
                .stroke('#e5e7eb');

            // Certificate body
            const startY = 260;
            doc.fontSize(14)
                .fillColor('#374151')
                .font('Helvetica')
                .text('This is to certify that', 0, startY, { align: 'center' });

            doc.fontSize(24)
                .fillColor('#1e40af')
                .font('Helvetica-Bold')
                .text(internData.name, 0, startY + 40, { align: 'center' });

            doc.fontSize(14)
                .fillColor('#374151')
                .font('Helvetica')
                .text('has successfully completed their internship at NISH E SERVICE', 0, startY + 80, { align: 'center' });

            // Internship details
            const formatDate = (date) => {
                return new Date(date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                });
            };

            doc.fontSize(12)
                .fillColor('#6b7280')
                .font('Helvetica')
                .text(`Role: ${internData.role}`, 0, startY + 120, { align: 'center' });

            doc.text(`Department: ${internData.department}`, 0, startY + 140, { align: 'center' });

            doc.text(
                `Duration: ${formatDate(internData.startDate)} to ${formatDate(internData.endDate)}`,
                0,
                startY + 160,
                { align: 'center' }
            );

            doc.fontSize(11)
                .fillColor('#9ca3af')
                .text(`Certificate ID: ${internData.registerId}`, 0, startY + 185, { align: 'center' });

            // Footer section
            const footerY = doc.page.height - 150;

            // Signature line
            doc.fontSize(10)
                .fillColor('#111827')
                .font('Helvetica')
                .text('_______________________', doc.page.width - 250, footerY, {
                    align: 'left',
                    width: 200
                });

            doc.fontSize(12)
                .fillColor('#374151')
                .font('Helvetica-Bold')
                .text('Authorized Signature', doc.page.width - 250, footerY + 20, {
                    align: 'left',
                    width: 200
                });

            doc.fontSize(10)
                .fillColor('#6b7280')
                .font('Helvetica')
                .text('NISH E SERVICE', doc.page.width - 250, footerY + 40, {
                    align: 'left',
                    width: 200
                });

            // Date issued
            doc.fontSize(10)
                .fillColor('#6b7280')
                .text(
                    `Issued on: ${new Date().toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                    })}`,
                    100,
                    footerY + 30
                );

            // Finalize the PDF
            doc.end();

            stream.on('finish', () => {
                resolve(outputPath);
            });

            stream.on('error', (error) => {
                reject(error);
            });

        } catch (error) {
            reject(error);
        }
    });
};

module.exports = { generateCertificate };
