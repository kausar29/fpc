using Microsoft.Reporting.WebForms;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject
{
    public partial class WebForm1 : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                string Token = string.Empty;

                if (Request.QueryString["tkcnfrce"] != null)
                {
                    Token = Request.QueryString["tkcnfrce"].ToString();
                    if (GlobalToken.GToken == Token)
                    {
                        generateReport();
                    }
                    else
                    {
                        Response.Write("Sorry you are not permitted to access this software....!!! ");
                    }
                }


            }

        }


        private DataTable GetSPResult()
        {
            DataTable ResultsTable = new DataTable();

            SqlConnection conn = new SqlConnection(ConfigurationManager
              .ConnectionStrings["SqlConnectionString"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("Rpt_styleManagementByStyleId", conn);
                cmd.CommandType = CommandType.StoredProcedure;
              
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }

            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }


        protected void generateReport()
        {
            DataTable dt = GetSPResult();
            ReportDataSource rd = new ReportDataSource("dsStyle", dt);
            //this.ReportViewer1.LocalReport.DataSources.Clear();
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.Refresh();
            //var bytes = ReportViewer1.LocalReport.Render("PDF");
            //Response.Buffer = true;
            //Response.ContentType = "application/pdf";
            //Response.AddHeader("content-disposition", "inline;attachment; filename=Sample.pdf");
            //Response.BinaryWrite(bytes);
            //Response.Flush(); // send it to the client to download
            //Response.Clear();

        }
    }
}