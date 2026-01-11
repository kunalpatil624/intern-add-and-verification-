const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Helper function for date formatting
const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
};

/**
 * Generate an internship certificate PDF
 * @param {Object} internData - Intern information
 * @param {String} outputPath - Where to save the PDF
 */
const generateCertificate = (internData, outputPath) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                size: 'A4',
                layout: 'landscape',
                margins: { top: 50, bottom: 50, left: 50, right: 50 }
            });

            const stream = fs.createWriteStream(outputPath);
            doc.pipe(stream);

            // Certificate border
            doc.rect(30, 30, doc.page.width - 60, doc.page.height - 60)
                .lineWidth(3).stroke('#2563eb');
            doc.rect(40, 40, doc.page.width - 80, doc.page.height - 80)
                .lineWidth(1).stroke('#2563eb');

            // Header
            doc.fontSize(32).fillColor('#1e40af').font('Helvetica-Bold')
                .text('NISH E SERVICE', 0, 80, { align: 'center' });
            doc.fontSize(12).fillColor('#6b7280').font('Helvetica')
                .text('Intern Management System', 0, 120, { align: 'center' });

            // Title
            doc.fontSize(28).fillColor('#111827').font('Helvetica-Bold')
                .text('CERTIFICATE OF INTERNSHIP', 0, 180, { align: 'center' });

            doc.moveTo(200, 220).lineTo(doc.page.width - 200, 220)
                .lineWidth(2).stroke('#e5e7eb');

            // Body
            const startY = 260;
            doc.fontSize(14).fillColor('#374151').font('Helvetica')
                .text('This is to certify that', 0, startY, { align: 'center' });
            doc.fontSize(24).fillColor('#1e40af').font('Helvetica-Bold')
                .text(internData.name, 0, startY + 40, { align: 'center' });
            doc.fontSize(14).fillColor('#374151').font('Helvetica')
                .text('has successfully completed their internship at NISH E SERVICE', 0, startY + 80, { align: 'center' });

            doc.fontSize(12).fillColor('#6b7280').font('Helvetica')
                .text(`Role: ${internData.role}`, 0, startY + 120, { align: 'center' })
                .text(`Department: ${internData.department}`, 0, startY + 140, { align: 'center' })
                .text(`Duration: ${formatDate(internData.startDate)} to ${formatDate(internData.endDate)}`, 0, startY + 160, { align: 'center' });
            doc.fontSize(11).fillColor('#9ca3af')
                .text(`Certificate ID: ${internData.registerId}`, 0, startY + 185, { align: 'center' });

            // Footer
            const footerY = doc.page.height - 150;
            doc.fontSize(10).fillColor('#111827').font('Helvetica')
                .text('_______________________', doc.page.width - 250, footerY, { align: 'left', width: 200 });
            doc.fontSize(12).fillColor('#374151').font('Helvetica-Bold')
                .text('Authorized Signature', doc.page.width - 250, footerY + 20, { align: 'left', width: 200 });
            doc.fontSize(10).fillColor('#6b7280').font('Helvetica')
                .text('NISH E SERVICE', doc.page.width - 250, footerY + 40, { align: 'left', width: 200 });
            doc.fontSize(10).fillColor('#6b7280')
                .text(`Issued on: ${formatDate(new Date())}`, 100, footerY + 30);

            doc.end();
            stream.on('finish', () => resolve(outputPath));
            stream.on('error', (error) => reject(error));
        } catch (error) {
            reject(error);
        }
    });
};

/**
 * Generate an Offer Letter PDF
 * @param {Object} internData - Intern information
 * @param {String} outputPath - Where to save the PDF
 */
const generateOfferLetter = (internData, outputPath) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                size: 'A4',
                margins: { top: 60, bottom: 60, left: 60, right: 60 }
            });

            const stream = fs.createWriteStream(outputPath);
            doc.pipe(stream);

            // Header
            doc.fontSize(24).fillColor('#1e40af').font('Helvetica-Bold')
                .text('NISH E SERVICE', { align: 'center' });
            doc.fontSize(10).fillColor('#6b7280').font('Helvetica')
                .text('Empowering Future Professionals', { align: 'center' });
            doc.moveDown(0.5);

            // Line separator
            doc.moveTo(60, doc.y).lineTo(doc.page.width - 60, doc.y)
                .lineWidth(2).stroke('#2563eb');
            doc.moveDown(1.5);

            // Title
            doc.fontSize(20).fillColor('#111827').font('Helvetica-Bold')
                .text('OFFER LETTER', { align: 'center' });
            doc.moveDown(1);

            // Date
            doc.fontSize(11).fillColor('#374151').font('Helvetica')
                .text(`Date: ${formatDate(new Date())}`, { align: 'right' });
            doc.moveDown(1);

            // Reference
            doc.fontSize(11).fillColor('#374151')
                .text(`Ref: ${internData.registerId}`, { align: 'left' });
            doc.moveDown(1);

            // Recipient
            doc.fontSize(12).fillColor('#111827').font('Helvetica-Bold')
                .text(`Dear ${internData.name},`);
            doc.moveDown(0.5);

            // Body content
            doc.fontSize(11).fillColor('#374151').font('Helvetica')
                .text(`We are pleased to offer you an internship position at NISH E SERVICE. After careful review of your application and qualifications, we believe you will be a valuable addition to our team.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`Please find below the details of your internship:`, { align: 'justify' });
            doc.moveDown(0.5);

            // Details table
            const detailsY = doc.y;
            doc.font('Helvetica-Bold').text('Position:', 80, detailsY);
            doc.font('Helvetica').text(internData.role, 200, detailsY);

            doc.font('Helvetica-Bold').text('Department:', 80, detailsY + 20);
            doc.font('Helvetica').text(internData.department, 200, detailsY + 20);

            doc.font('Helvetica-Bold').text('Start Date:', 80, detailsY + 40);
            doc.font('Helvetica').text(formatDate(internData.startDate), 200, detailsY + 40);

            doc.font('Helvetica-Bold').text('End Date:', 80, detailsY + 60);
            doc.font('Helvetica').text(formatDate(internData.endDate), 200, detailsY + 60);

            if (internData.stipend > 0) {
                doc.font('Helvetica-Bold').text('Stipend:', 80, detailsY + 80);
                doc.font('Helvetica').text(`₹${internData.stipend}/month`, 200, detailsY + 80);
                doc.y = detailsY + 110;
            } else {
                doc.y = detailsY + 90;
            }

            doc.moveDown(1);
            doc.font('Helvetica')
                .text(`During your internship, you will be working under the guidance of our experienced team members and will have the opportunity to gain practical experience in your field.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`Please confirm your acceptance of this offer by signing the attached copy and returning it to our HR department.`, { align: 'justify' });
            doc.moveDown(1);

            doc.text(`We look forward to having you on our team!`);
            doc.moveDown(2);

            // Signature
            doc.text('Best Regards,');
            doc.moveDown(1.5);
            doc.text('_______________________');
            doc.font('Helvetica-Bold').text('HR Department');
            doc.font('Helvetica').text('NISH E SERVICE');

            // Footer
            doc.fontSize(9).fillColor('#9ca3af')
                .text('This is a computer-generated document.', 60, doc.page.height - 50, { align: 'center' });

            doc.end();
            stream.on('finish', () => resolve(outputPath));
            stream.on('error', (error) => reject(error));
        } catch (error) {
            reject(error);
        }
    });
};

/**
 * Generate a Recommendation Letter PDF
 * @param {Object} internData - Intern information
 * @param {String} outputPath - Where to save the PDF
 */
const generateRecommendationLetter = (internData, outputPath) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                size: 'A4',
                margins: { top: 60, bottom: 60, left: 60, right: 60 }
            });

            const stream = fs.createWriteStream(outputPath);
            doc.pipe(stream);

            // Header
            doc.fontSize(24).fillColor('#1e40af').font('Helvetica-Bold')
                .text('NISH E SERVICE', { align: 'center' });
            doc.fontSize(10).fillColor('#6b7280').font('Helvetica')
                .text('Empowering Future Professionals', { align: 'center' });
            doc.moveDown(0.5);

            // Line separator
            doc.moveTo(60, doc.y).lineTo(doc.page.width - 60, doc.y)
                .lineWidth(2).stroke('#2563eb');
            doc.moveDown(1.5);

            // Title
            doc.fontSize(20).fillColor('#111827').font('Helvetica-Bold')
                .text('LETTER OF RECOMMENDATION', { align: 'center' });
            doc.moveDown(1);

            // Date
            doc.fontSize(11).fillColor('#374151').font('Helvetica')
                .text(`Date: ${formatDate(new Date())}`, { align: 'right' });
            doc.moveDown(1);

            // Reference
            doc.text(`Ref: ${internData.registerId}`, { align: 'left' });
            doc.moveDown(1);

            // To whom it may concern
            doc.fontSize(12).fillColor('#111827').font('Helvetica-Bold')
                .text('To Whom It May Concern,');
            doc.moveDown(0.5);

            // Body content
            doc.fontSize(11).fillColor('#374151').font('Helvetica')
                .text(`I am writing to recommend ${internData.name}, who completed an internship at NISH E SERVICE as a ${internData.role} in the ${internData.department} department from ${formatDate(internData.startDate)} to ${formatDate(internData.endDate)}.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`During the internship period, ${internData.name} demonstrated exceptional dedication, professionalism, and a strong willingness to learn. The intern consistently showed initiative in taking on new responsibilities and displayed excellent problem-solving skills.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`${internData.name} worked effectively both independently and as part of our team, contributing valuable insights and maintaining a positive attitude throughout the internship. The intern's technical skills, combined with strong communication abilities, made them a valuable asset to our organization.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`I have no hesitation in recommending ${internData.name} for any future opportunities. I am confident that the skills and experience gained during this internship will serve them well in their professional career.`, { align: 'justify' });
            doc.moveDown(0.5);

            doc.text(`Please feel free to contact me if you require any additional information.`, { align: 'justify' });
            doc.moveDown(1.5);

            // Signature
            doc.text('Sincerely,');
            doc.moveDown(1.5);
            doc.text('_______________________');
            doc.font('Helvetica-Bold').text('Authorized Signatory');
            doc.font('Helvetica').text('NISH E SERVICE');
            doc.moveDown(0.5);
            doc.fontSize(10).fillColor('#6b7280')
                .text('Email: hr@nisheservice.com');

            // Footer
            doc.fontSize(9).fillColor('#9ca3af')
                .text('This is a computer-generated document.', 60, doc.page.height - 50, { align: 'center' });

            doc.end();
            stream.on('finish', () => resolve(outputPath));
            stream.on('error', (error) => reject(error));
        } catch (error) {
            reject(error);
        }
    });
};

module.exports = { generateCertificate, generateOfferLetter, generateRecommendationLetter };

