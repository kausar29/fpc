using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.EntityBase
{
    public class GridOptions
    {
        public int skip { get; set; }
        public int take { get; set; }
    }
    
    public class GridColumns
    {
        public string field { get; set; }
        public string title { get; set; }
        public string width { get; set; }
        //public string footerTemplate { get; set; }
        //public string template { get; set; }
        public bool filterable { get; set; }
        public bool sortable { get; set; }
        public bool hidden { get; set; }
    }

    public class GridResult<T>
    {

        public GridEntity<T> Data(List<T> list, int totalCount)
        {
            var dEntity = new GridEntity<T>();
            dEntity.Items = list ?? new List<T>();
            dEntity.TotalCount = totalCount;
            dEntity.Columnses = new List<GridColumns>();
            return dEntity;
        }
        public GridEntity<T> Data1(List<T> list, int totalCount, int totalData)
        {
            var dEntity = new GridEntity<T>();
            dEntity.Items = list ?? new List<T>();
            dEntity.TotalCount = totalCount;
            dEntity.TotalData = totalData;

            dEntity.Columnses = new List<GridColumns>();
            return dEntity;
        }
    }

    public class GridEntity<T>
    {
        public IList<T> Items { get; set; }
       // public IList<T> Details { get; set; }
        public int TotalCount { get; set; }
        //public int DetailsCount { get; set; }
        public int? TotalData { get; set; }
        public IList<GridColumns> Columnses { get; set; }

    }


}
