/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e9d7335d413c44a696eec45ee3abec0",
"__all_8d_8mts.html#a404a74bd0ee0244bde1dcd1b42f2a19c",
"__all_8d_8mts.html#a52559b9e925a6bccbebc30da16bb92b1",
"__all_8d_8mts.html#a67de20a1a94294475059e7ffa9d45429",
"__all_8d_8mts.html#a7b2b9db203a83ac6ce1dc484c233773f",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22efa7736d52add43418b88f40ba8c8148ad8",
"__all_8d_8mts.html#a9ece5c83e451ad8a1dcafac08200a0d3",
"__all_8d_8mts.html#ab1143cf6f3dadd411bb76af67266b95c",
"__all_8d_8mts.html#ac7ca9212a47ae1db68c1b3a465f46f55",
"__all_8d_8mts.html#ada6cfa3e1268b2ec02ad53d6e167557b",
"__all_8d_8mts.html#aec968a0da1b3de01b99e7854cf521cf2",
"__all_8d_8mts.html#afcadc5f0767772e40cefd054e4278155",
"classAABBTreePolyline3.html#a2a68766ff00da0e27174afc14c39ccec",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a99d8412bcf2c0489a4c53f217c8d2dac",
"classAlphaShapeStats.html#aa628873a3f532600637823dc6341c6d4",
"classBSplineSurface.html#ace41381c82d09ce13345bcbd20703146",
"classBitSet.html#a9e53de686af2384707d6757a5c2f4bd6",
"classBox1i64.html#abef0a85746acbc537701ee299128475e",
"classBox3i.html#af7b2a97d346ba0b7ad2e00ee3d25b1b7",
"classBuffer__MR__NodeId__MR__NodeId.html#a853e2252ec4d5ea97afbbc0ee98c8e7a",
"classCameraPointsTriangulationSettings.html",
"classChangePolylineAction.html",
"classCloudPartMapping.html#a06213d3ed15bb28da4730f60caba36a1",
"classConeObject.html#aa0196a668a31c8f25d7f6996fd4df9b9",
"classCylinder3d.html",
"classDecimateSettings.html#aeaa519f1b29854f8e1fe8fa60579390e",
"classDistanceMapLoadSettings.html#a37e8e0e649d50b5e6150ab319a40ed20",
"classEdgeBitSet.html",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty__ReachedVert.html#a16063a2f14a1def6295bf5c934c9a3fe",
"classEmbeddedStructureParameters.html#ab960f469a616d808febc571d17f4b7f0",
"classFaceDistancesSettings.html#ad04f504fb68961fc358ebc7183e6cf9e",
"classFastWindingNumber.html#adfca4889b9ba8f9f61b8322132d6c666",
"classFeatures_1_1MeasureResult__Distance.html",
"classFillHoleParams.html#a03d6325ba9ccc109b92edf1f9bdddeb4",
"classFixUndercuts_1_1ImproveDirectionParameters.html#a0eb78744453f06038127c9bd1653781c",
"classGraphEdgeBitSet.html#a399f61b1c0b35b9f5e991d8eb49bc061",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a6f9090d6bb9be304d693f2142b9796d3",
"classImage.html#ae797840077672dead93a2888c2c0bd24",
"classLine2d.html#ae6351925e82d85a37f920826a408c26a",
"classLineSegm3d.html#affe21024b1b8f6b561c4ad9ce817f26e",
"classMatrix2b.html#aeb6d728ebc144a2f648fcb2dd266a639",
"classMatrix4d.html#a3f7b0c3683ed26a26a56ebbecd9bf7e5",
"classMesh.html",
"classMeshBuilder_1_1Triangle.html#aab96982cb415ef1c8bbdb7477686e8db",
"classMeshLoad_1_1NamedMesh.html#a0eb7cc282c2e5ab3d60dbd691ff43212",
"classMeshOrPoints__ProjectionResult.html#a66489c769d54c2ceaabe04e8e0d4823b",
"classMeshTopology.html#a0fde37962516edd98b8602a0a025ac5b",
"classModelBaseRenderParams.html#a282b860c07b03f8957d7f885c94a2e14",
"classNesting_1_1Nesting3mfParams.html#adf5e0a2a73d4cc9f6ead3207b5f32576",
"classNoDefInit__MR__Id__MR__SurfaceDistanceStartTag.html#a7ab2ddae313fa48bcadb6d7224b2f3a4",
"classNodeNode.html#a3646fd502a7a9bc3110dc1b32f15b6d8",
"classObject.html#a48b30a3f1247b5bfaf6d81b5b7bcdf82",
"classObjectDistanceMap.html#ad5ef96c8db49252cb6475080f83143f4",
"classObjectLabel.html#a760ee26badc98cc04cb5bd3ad95c579d",
"classObjectLinesHolder.html#a5ad6f396a56372a4f062ee2e096bcb00",
"classObjectMesh.html#ae2c7b7879586a300605fb63f9b06304e",
"classObjectPoints.html#a18a5cafb67f2dc7c9b79e451099c1b57",
"classObjectPointsHolder.html#af07999189655874080a7d0dc186895c4",
"classObjectVoxels.html#ae4ff127cf436f1e7e665f42c5242d88a",
"classPartialChangeMeshDataAction.html#abf01a13212e74f876d676240caa834c9",
"classPlaneObject.html#a1f58375099fc63436ca55fd53b47b228",
"classPointCloudRelaxParams.html#ae5007c9925b5a920467967ba9122e6bf",
"classPointObject.html#ae6ace79a46bc39bede698ba39f43811c",
"classPointsToMeshParameters.html#a39e85135d3da8aa13e5ddd79afb90b0b",
"classPolylineTopology.html#a51914f9d7cbed17d3a9bb2efc05828c8",
"classQuadraticForm2d.html#aab9acb5925cb9b0907b7f63015dff80d",
"classRasterInfo.html",
"classRigidScaleXf3f.html",
"classSegmentSegmentIntersectResult.html#a7275421accf275709a5de76af226caea",
"classSimpleSegmentBdData.html#a27ac27a87eb1c3e8257b274920ca4a53",
"classSphereObject.html#a414aff783814705d8e9a9f71b11c7355",
"classSymMatrix2f.html#a99051be07db6340ac58081b03e055b22",
"classSymMatrix4d.html#afe013b9696fd8000e9e0dc7a2b2579dc",
"classTexturePerFace.html#a64813e2f85e27a26b62546545228ffc9",
"classTriTriDistanceParams__float.html#a45fa1cd0abb333aa3b9d0c09e83a2017",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a40ecb9fd1f3ebd40187bc170cb46d7ab",
"classUndirectedEdgeBitSet.html#a4e448cde4066364de20d882df36b5960",
"classUndirectedEdgeUndirectedEdge.html#a642f968d43e2b958a99bcbbc5d7b7c21",
"classVector3__unsigned__char.html#a79b11076b017ce9f24369de1b6345083",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#aec53473c89e194946693c9ec4993a421",
"classVector__MR__Box3f__MR__NodeId.html#a4e4cb01f2a5c8d0ac6f402fc6b2badea",
"classVector__MR__EdgeId__MR__VertId.html#a9f3ae7d9ae0a64e946d0c2feaea7d3b2",
"classVector__MR__GraphVertId__MR__GraphVertId.html#af6222a01dfcee7194e0b66976f7bb6ab",
"classVector__MR__Line3d.html#a5a5bdb2650129bdfa0828d0d852922f4",
"classVector__MR__Nesting__NestingResult__MR__ObjId.html#a1b5dbad41946ec6ca30c4eca696988b1",
"classVector__MR__OneMeshIntersection.html#a747dad3365920a4b053f90c9c3a7dbd1",
"classVector__MR__RegionId__MR__RegionId.html#aa86ecc22386e54c4f026b88e4521288d",
"classVector__MR__Vector2d__MR__VertId.html#adec0139d8f85822e789ca99e2e9cbeb0",
"classVector__MR__Vector__MR__Vector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag__int.html#a25a6ee314d4b5baac583bbc521a2b02e",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html#a735c3f38dac335aad0bb04180fc3649a",
"classVector__char__MR__VertId.html#aa031d2d7128350521ad999142da9bbaa",
"classVector__int__MR__FaceId.html#ab0cb653467434a0023d2c0c21ee701af",
"classVector__int__MR__VertId.html#ac1713f895a26128cd69b056e17ac4986",
"classVector__std__vector__MR__EdgePoint__MR__VertId.html#a08a2919fb739ca02ae2606deadc76e0b",
"classVertBitSet.html#a00afaf01eb33f804108c326c77d486b6",
"classVertCoordsDiff.html#add7266a8ec69627f56cdcb2d44be0e45",
"classViewportProperty__MR__Matrix3f.html#aea09420cf094885b82385715c77d99e1",
"classVoxelBitSet.html#a2638ea828f941ca1a05ae05346dae6ef",
"classVoxelsLoad_1_1RawParameters.html#a7c4408e8da3e398b78886d50c3e3cb48",
"classWholeEdgeMap.html#a2639fb6ef591f81273acdb50ba708c15",
"classexpected__MR__LoadedObjects__std__string.html#af749cae01023f714add728c9e36ae64b",
"classexpected__MR__Vector3i__std__string.html#abc3999ed9f9560d78988a2d9bc5fe48b",
"classexpected__std__vector__MR__FaceFace__std__string.html#ad8ab05429320456d9ecc06d6e5ff4269",
"classphmap_1_1phmap__flat__hash__map__MR__GraphEdgeId__MR__GraphEdgeId__phmap__Hash__MR__GraphEd715dd0c07d1a3acb8ee7f038605d70bd.html#a6074746808df0ad0492eb38f12809464",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html#a623b9c5ca73e1cd10438cdddf19399b4",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__int__phmap__Hash__MR__UndirectedEdge1c615373b1fd490ba7a1b7a858e67b62.html#a6cf0f078b5d9a8887d6c3fac2e0fb524",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_c667e4874bca93445a500a236563f614.html#a6a5a23bc85f72e630c9f65b2018ac2c4",
"classstd__array__MR__PreciseVertCoords2__6.html#a19f6458bd26d3f7e555af7cbf5d6b828",
"classstd__function__MR__Vector3f__from__MR__VertId.html",
"classstd__function__float__from__MR__VertId.html#a3ca25de33dabc125ca7137a693881dc7",
"classstd__function__void__from__const__MR__Features__SubfeatureInfo__ref.html#ab98cc430f70e8f9859645d734336a6ad",
"classstd__optional__MR__Plane3d.html",
"classstd__pair__MR__DistanceMap__MR__DistanceMap.html#aecfa4068d1473cb0e7842b7462792cfb",
"classstd__pair__const__MR__UndirectedEdgeId__MR__UndirectedEdgeId.html#a39feec7ee60a38d63588318e5655f1ea",
"classstd__shared__ptr__MR__ChangVoxelSelectionAction.html#a456c96b9ae9b45de1f1bab8659597782",
"classstd__shared__ptr__MR__ChangeMeshTexturePerFaceAction.html#af0ddc0d5a71c297abf36131e45d00b6e",
"classstd__shared__ptr__MR__ChangePolylinePointsAction.html#a4f02fb4c93607ab0af5124bfd94a449e",
"classstd__shared__ptr__MR__FastWindingNumber.html#a1e485edfddf53babbce2701d4286f73f",
"classstd__shared__ptr__MR__ObjectChildrenHolder.html#aaf4c39e382e26222f68e0fe339db3930",
"classstd__shared__ptr__MR__PartialChangeMeshTopologyAction.html#aa5fe581522f8d634313b8a73a5dc3a11",
"classstd__shared__ptr__const__MR__Object.html#aa6a649d8d45023e7ae71b21473ef9dd7",
"classstd__variant__MR__Polynomial__float__0__MR__Polynomial__float__1__MR__Polynomial__float__2_ae3b0a1d42de0eaddc403a8daeed3d7f.html#a9a079da10d8e5c75eca6e345986f9db1",
"classstd__vector__MR__AffineXf3f__MR__Allocator__MR__AffineXf3f.html#a0ec61d6a1f64cefd21ca835ba067511e",
"classstd__vector__MR__Color.html#aed8766dff4e9f61364cbcc7a340d8927",
"classstd__vector__MR__EdgeTri.html#a0762a3e9d7853c331d767dc16586704d",
"classstd__vector__MR__Features__AlignPair.html#a98bcb7c4d10045612fa70be97ba3817b",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#ac0abe146f7c2f094dc1120dae7814154",
"classstd__vector__MR__Line3Mesh__double.html#aab5fdf73a132403af74a68ada268d323",
"classstd__vector__MR__MeshProjectionResult.html#a613a1d52bdb0894477684e9ce02aa255",
"classstd__vector__MR__ObjFaceId__MR__Allocator__MR__ObjFaceId.html",
"classstd__vector__MR__Plane3d__MR__Allocator__MR__Plane3d.html#ac6e5ae455b4640aa543f532e11de65e6",
"classstd__vector__MR__SliceInfo.html#a832fc5aeaefe02ca8cec69a876fd1a57",
"classstd__vector__MR__VarEdgeTri__MR__Allocator__MR__VarEdgeTri.html#a6e6e995d16c57d43cf599d2f184a393b",
"classstd__vector__MR__Vector3f__MR__Allocator__MR__Vector3f.html#a951678103e95900a5a51653d215a0503",
"classstd__vector__MR__VertId__MR__Allocator__MR__VertId.html#a912df10f4f8a2cd954a41f492fbdd3d1",
"classstd__vector__char__MR__Allocator__char.html#ada2479eb4e3eb24bb79ae72cb7f86582",
"classstd__vector__size__t.html#a335f175132a78f7677c9217c7562ebca",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#aea81914b62b7734fdce834a015f5387e",
"classstd__vector__std__shared__ptr__MR__ObjectLines.html#ad3868276d8bb242d5eb2f06e6d7a4f30",
"classstd__vector__std__vector__MR__EdgeId.html#aa801d0d491d570ac0a2a8bce02749183",
"classstd__vector__std__vector__MR__VertId.html#a9a650f5ba89ea7440732f5472a31b979",
"globals_q.html",
"index_8d_8mts.html#a2199d23b72a1248440f94dd7096527fd",
"index_8d_8mts.html#a44119f6e99149604bb77277bf3353b31",
"index_8d_8mts.html#a6682950590e4157ecd410fd6f5e07587",
"index_8d_8mts.html#a88463b301e6df6b918089e17f445253e",
"index_8d_8mts.html#aac34cfb9c5094eabadfa0ec95326c25c",
"index_8d_8mts.html#ad3b6f0e5db4a023d031067d5a74522b2",
"index_8d_8mts.html#af801031264695b0d1175097c8ecd89c8",
"namespaceLinesSave.html#ab124645dbfb5d3511a820548ae6ee047",
"namespaceMeshSave.html#ab8abde19d23ec0144b2ae65cd4883b51",
"namespaceVoxelsLoad.html#ad1c7c4773b844ded43b3ca7e2b9795c8a570752a60564ff2d49ed099a4d86910a"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';