using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Reflection;
using System.Text;


namespace RepositoryLayer.DBConnection
{
    public static class Connection
    {
        public static string master_con { get; set; }
        public static string con { get; set; }
        public static string fair_con { get; set; }
    }

    public class ConnectionManager
    {
        private readonly IConfiguration _configuration;

        public ConnectionManager(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public string GetFairCon()
        {
            return _configuration.GetConnectionString("fair_shop_con");
        }
        public string Getmaster_con()
        {
            return _configuration.GetConnectionString("master_con");
        }
        public string Getdatabaseconnection() 
        {
            return _configuration.GetConnectionString("databaseconnection");
        }

        public DataTable ListToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);
            foreach (PropertyInfo prop in Props)
            {
                dataTable.Columns.Add(prop.Name);
            }
            foreach (T item in items)
            {
                var values = new object[Props.Length];
                for (int i = 0; i < Props.Length; i++)
                {
                    values[i] = Props[i]?.GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }
            return dataTable;
        }

    }

}
