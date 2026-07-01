using AutoMapper;
using ElectronicStoreApi.Models;
using ElectronicStoreApi.DTOs.Product;
using ElectronicStoreApi.DTOs.Category;

namespace ElectronicStoreApi.Mapping
{
    // جميع قواعد التحويل بين Models و DTOs
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // تحويل Product -> ProductDto
            CreateMap<Product, ProductDto>()

                // تحويل اسم التصنيف
                .ForMember(
                    dest => dest.CategoryName,
                    opt => opt.MapFrom(
                        src => src.Category!.Name));

            // تحويل CreateProductDto -> Product
            CreateMap<CreateProductDto, Product>();

            // تحويل Category -> CategoryDto
            CreateMap<Category, CategoryDto>();

            // تحويل CreateCategoryDto -> Category
            CreateMap<CreateCategoryDto, Category>();
        }
    }
}