using Microsoft.Reporting.WebForms;
using Newtonsoft.Json;
using PdfiumViewer;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Data;
using System.Drawing;
using System.Drawing.Printing;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Sockets;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.UI;
using System.Windows.Media;

namespace ReportProject.FairShopManagement.DeliverySlipPrint_2 
{
    public partial class DeliverySlipPrint : System.Web.UI.Page
    {
        protected async void Page_Load(object sender, EventArgs e)
        {
            var ddfd = System.Drawing.Printing.PrinterSettings.InstalledPrinters.Cast<string>().ToList();
            //foreach (string printer in System.Drawing.Printing.PrinterSettings.InstalledPrinters)
            //{
            //    Console.WriteLine(printer);
            //}
            PdfiumLoader.LoadPdfium();
            if (!Page.IsPostBack)
            {
                // Check if the query string contains the necessary parameters
                if (Request.QueryString["tkcnfrce"] != null)
                {
                    string token = Request.QueryString["tkcnfrce"];
                    string punchcardno = Request.QueryString["punchcardno"] ?? string.Empty;
                    string userid = Request.QueryString["userid"] ?? string.Empty;
                    string url = Request.QueryString["url"] ?? string.Empty;
                    string printerName = Request.QueryString["printername"] ?? "RONGTA 80mm Series Printer";
                    //  GetPDF();
                    await generateReportLocal(punchcardno, userid, url, printerName);
                }
            }
        }
        private void GetPDF()
        {
            // Replace with your printer's IP address and port
            string printerIp = "192.168.18.30"; // Example IP address
            int printerPort = 9100; // Common port for TCP printers

            // The text you want to print
            string message = "Hello, World!\n"; // Newline for proper finishing

            // Convert the message to a byte array
            byte[] bytes = Encoding.UTF8.GetBytes(message);

            try
            {
                // Create a TcpClient and connect to the printer
                using (TcpClient client = new TcpClient(printerIp, printerPort))
                {
                    // Get the network stream
                    using (NetworkStream stream = client.GetStream())
                    {
                        // Send the data to the printer
                        stream.Write(bytes, 0, bytes.Length);
                        Console.WriteLine("Document sent to printer successfully.");
                    }
                }
            }
            catch (SocketException se)
            {
                Console.WriteLine($"Socket error: {se.Message}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"An error occurred: {ex.Message}");
            }
        }

        protected async Task generateReportLocal(string punchcardno, string userid, string url, string printerName)
        {
            DataTable dt = new DataTable();
            string apiUrl = $"{url}FSM_Transaction/GetRequsitionListByPunch/{punchcardno}/{userid}";

            using (HttpClient client = new HttpClient())
            {
                try
                {
                    // Make an asynchronous API call to fetch the data
                    var response = await client.GetAsync(apiUrl);
                    if (response.IsSuccessStatusCode)
                    {
                        // Read the response content as a string
                        string jsonResponse = await response.Content.ReadAsStringAsync();

                        // Deserialize the JSON response into a List<Dictionary<string, string>>
                        var requisitionList = JsonConvert.DeserializeObject<List<Dictionary<string, string>>>(jsonResponse);

                        // Convert List<Dictionary<string, string>> to DataTable
                        dt = ConvertToDataTable(requisitionList);

                        if (!dt.Columns.Contains("QRCode"))
                        {
                            dt.Columns.Add("QRCode", typeof(string));
                        }

                        bool isFirstRow = true;

                        foreach (DataRow row in dt.Rows)
                        {
                            if (isFirstRow)
                            {
                                string invoiceNumber = row["GroupId"].ToString();
                                row["QRCode"] = GenerateQrCode(invoiceNumber);
                                isFirstRow = false;
                            }
                            else
                            {
                                row["QRCode"] = "";
                            }
                        }


                    }
                    else
                    {
                        // Handle API error case
                        throw new Exception($"Error calling API: {response.StatusCode}");
                    }
                }
                catch (Exception ex)
                {
                    // Handle exceptions
                    Response.Clear();
                    Response.Write($"Error: {ex.Message}");
                    Response.End(); // End the response here
                    return;
                }
            }
            //  PrintDocument printDoc = new PrintDocument();
            //printDoc.PrinterSettings.PrinterName = "RONGTA 80mm Series Printer";


            ReportDataSource rd = new ReportDataSource("Invoice_Print_by_Punch", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Delivery_Slip_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            if (dt.Rows.Count > 0)
            {
                string mimeType;
                string encoding;
                string fileNameExtension;
                string[] streams;
                Warning[] warnings;
                var bytes = ReportViewer1.LocalReport.Render("PDF", null, out mimeType, out encoding, out fileNameExtension, out streams, out warnings);
                CreatePDFReport(bytes, printerName);
                var script = @"setTimeout(function() {
                                        window.close(); // Close the window after 1 second
                                    }, 1000);";

                ScriptManager.RegisterStartupScript(this, GetType(), "CloseWindow", script, true);
            }
        }
        private static void CreatePDFReport(byte[] reportBytes, string printerName)
        {
            using (MemoryStream ms = new MemoryStream(reportBytes))
            {
                // Load the PDF from the MemoryStream
                using (var pdfDocument = PdfiumViewer.PdfDocument.Load(ms))
                {
                    PrintDocument printDoc = new PrintDocument();
                    printDoc.PrinterSettings.PrinterName = printerName;// "RONGTA 80mm Series Printer";//PrinterSettings.InstalledPrinters[0];
                    printDoc.DefaultPageSettings.Landscape = false;

                    // Assuming the PdfiumViewer supports getting the page size like this
                    var pageSize = pdfDocument.PageSizes[0]; // Get size of the first page
                    double pointsToMillimeters = 25.4 / 72; // 25.4 mm in an inch divided by 72 points in an inch

                    int widthInMillimeters = (int)(pageSize.Width * pointsToMillimeters);
                    int heightInMillimeters = (int)(pageSize.Height * pointsToMillimeters);


                    printDoc.DefaultPageSettings.PaperSize = new PaperSize("Custom", 580, 2970); // Set to 2x2 inch (80 mm)
                    printDoc.DefaultPageSettings.Margins = new Margins(0, 0, 0, 0); // No margins for full page print
                    int currentPage = 0;
                    // Handle PrintPage event
                    printDoc.PrintPage += (sender, e) =>
                    {
                        if (currentPage < pdfDocument.PageCount)
                        {
                            pdfDocument.Render(
                                currentPage, // Page index (0-based)
                                e.Graphics, // Graphics object to render to
                                e.Graphics.DpiX, // X DPI of the printer
                                e.Graphics.DpiY, // Y DPI of the printer
                                e.MarginBounds, // Bounds for printing
                                PdfRenderFlags.ForPrinting); // Render flags

                            currentPage++;
                            e.HasMorePages = currentPage < pdfDocument.PageCount;
                        }
                        else
                        {
                            e.HasMorePages = false; // No more pages
                        }
                    };
                    //// Create a Bitmap to render the PrintDocument
                    //using (Bitmap bitmap = new Bitmap(800, 600)) // Adjust size as needed
                    //{
                    //    // Use Graphics object to draw the document to the bitmap
                    //    using (Graphics graphics = Graphics.FromImage(bitmap))
                    //    {
                    //        // Draw the PrintDocument to the bitmap
                    //        printDoc.PrinterSettings.DefaultPageSettings.PrinterResolution.Kind = PrinterResolutionKind.High;
                    //        printDoc.PrintPage += (sender, e) =>
                    //        {
                    //            e.Graphics.DrawImage(bitmap, 0, 0);
                    //        };
                    //        printDoc.Print(); // This will invoke the PrintPage event
                    //    }

                    //    // Save the bitmap to the MemoryStream
                    //    bitmap.Save(ms, System.Drawing.Imaging.ImageFormat.Png);
                    //}

                    // Use memoryStream as needed, e.g., return it as a file in a web response
                    // For demonstration, you can write it to a file
                    //File.WriteAllBytes("output.png", ms.ToArray());

                    try
                    {
                        printDoc.Print(); // Initiates the printing
                        /* string printerIp = "192.168.18.30"; // Replace with your printer's IP
                         int printerPort = 9100; // Common port for TCP printers

                         using (TcpClient client = new TcpClient(printerIp, printerPort))
                         using (NetworkStream stream = client.GetStream())
                         {
                             // Send the PDF data
                            // stream.Write(ms.ToArray(), 0, ms.ToArray().Length);
                             //Console.WriteLine("Document sent to printer successfully.");
                         }

                         //printDoc.Print(); // Initiates the printing
                        */
                    }
                    catch (Exception ex)
                    {
                        Console.WriteLine($"Error printing document: {ex.Message}");
                    }
                }
            }
        }

        // Method to generate a QR code as a base64 string
        private string GenerateQrCode(string qrmsg)
        {
            using (var qRCodeGenerator = new QRCoder.QRCodeGenerator())
            {
                var qRCodeData = qRCodeGenerator.CreateQrCode(qrmsg, QRCoder.QRCodeGenerator.ECCLevel.Q);
                using (var qRCode = new QRCoder.QRCode(qRCodeData))
                {
                    using (Bitmap bitmap = qRCode.GetGraphic(5))
                    {
                        using (MemoryStream ms = new MemoryStream())
                        {
                            bitmap.Save(ms, System.Drawing.Imaging.ImageFormat.Png);
                            return Convert.ToBase64String(ms.ToArray());
                        }
                    }
                }
            }
        }

        private DataTable ConvertToDataTable(List<Dictionary<string, string>> list)
        {
            DataTable dt = new DataTable();

            // Check if the list is not empty
            if (list != null && list.Count > 0)
            {
                // Create columns based on the keys of the first dictionary
                foreach (var key in list[0].Keys)
                {
                    dt.Columns.Add(key);
                }

                // Populate the DataTable with data from the list
                foreach (var dictionary in list)
                {
                    DataRow row = dt.NewRow();
                    foreach (var key in dictionary.Keys)
                    {
                        row[key] = dictionary[key];
                    }
                    dt.Rows.Add(row);
                }
            }

            return dt;
        }
    }
}
