using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject
{
    public partial class Error : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!Page.IsPostBack)
            {
                Response.Write("\n");
                Response.Write("<h2><span style='font-weight:bold,font-size:15px' >Your login period has expired....!!! logout again then login and try again.!!! </span></h2>");
                
                Response.Redirect(DotnetCore.FrontURL);

            }

        }
    }
}